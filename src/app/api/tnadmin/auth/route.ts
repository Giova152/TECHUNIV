import { NextResponse } from "next/server";
import { z } from "zod";
import {
  ADMIN_COOKIE_NAME,
  isAdminAuthenticated,
  signAdminToken,
  verifyAdminCredentials,
} from "@/lib/admin-auth";
import {
  checkRateLimit,
  getClientIp,
  readJsonBodyWithLimit,
  verifySameOrigin,
} from "@/lib/security";

const loginSchema = z.object({
  email: z.string().trim().email("Adresse email invalide."),
  password: z.string().min(4, "Mot de passe requis.").max(120),
});

export async function GET() {
  const authenticated = await isAdminAuthenticated();
  return NextResponse.json({ authenticated });
}

export async function POST(request: Request) {
  if (!verifySameOrigin(request, true)) {
    return NextResponse.json(
      { error: "Origine non autorisée." },
      { status: 403 }
    );
  }

  const ip = getClientIp(request);
  const lockout = checkRateLimit(`tnadmin-lockout:${ip}`, 5, 15 * 60_000);
  if (!lockout.allowed) {
    return NextResponse.json(
      {
        error:
          "Trop de tentatives échouées. Compte temporairement verrouillé (15 min).",
      },
      { status: 429 }
    );
  }

  const bodyResult = await readJsonBodyWithLimit(request, 8_192);
  if (!bodyResult.ok) {
    return NextResponse.json(
      { error: bodyResult.error },
      { status: bodyResult.status }
    );
  }
  const body = bodyResult.data;

  const parsed = loginSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message || "Identifiants invalides." },
      { status: 400 }
    );
  }

  if (!verifyAdminCredentials(parsed.data.email, parsed.data.password)) {
    return NextResponse.json(
      { error: "Email ou mot de passe incorrect." },
      { status: 401 }
    );
  }

  const maxAgeSeconds = 60 * 60 * 8; // 8 hours
  const expiresAt = Date.now() + maxAgeSeconds * 1000;
  const token = signAdminToken(expiresAt);

  const response = NextResponse.json({ authenticated: true });
  response.cookies.set(ADMIN_COOKIE_NAME, token, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: maxAgeSeconds,
  });

  return response;
}

export async function DELETE() {
  const response = NextResponse.json({ authenticated: false });
  response.cookies.set(ADMIN_COOKIE_NAME, "", {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 0,
  });
  return response;
}
