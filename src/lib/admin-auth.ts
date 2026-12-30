import crypto from "node:crypto";
import { cookies } from "next/headers";

export const ADMIN_COOKIE_NAME = "techuniv_admin_session";

function getSessionSecret(): string {
  return (
    process.env.ADMIN_SESSION_SECRET?.trim() ||
    process.env.ADMIN_PASSWORD?.trim() ||
    process.env.ADMIN_ACCESS_KEY?.trim() ||
    "techuniv-local-dev-secret-key"
  );
}

export function getExpectedAdminEmail(): string {
  return (process.env.ADMIN_EMAIL?.trim() || "admin@techuniv.fr").toLowerCase();
}

export function getExpectedAdminPassword(): string {
  return (
    process.env.ADMIN_PASSWORD?.trim() ||
    process.env.ADMIN_ACCESS_KEY?.trim() ||
    "Techuniv@2026"
  );
}

export function signAdminToken(expiresAt: number): string {
  const payload = `admin:${expiresAt}`;
  const sig = crypto
    .createHmac("sha256", getSessionSecret())
    .update(payload)
    .digest("hex");
  return `${payload}:${sig}`;
}

export function verifyAdminToken(token: string | undefined): boolean {
  if (!token) return false;
  const parts = token.split(":");
  if (parts.length !== 3) return false;
  const [role, expStr, providedSig] = parts;
  if (role !== "admin") return false;

  const expiresAt = Number(expStr);
  if (!Number.isFinite(expiresAt) || Date.now() > expiresAt) {
    return false;
  }

  const expectedSig = crypto
    .createHmac("sha256", getSessionSecret())
    .update(`${role}:${expStr}`)
    .digest("hex");

  const a = Buffer.from(providedSig, "utf8");
  const b = Buffer.from(expectedSig, "utf8");
  if (a.length !== b.length) return false;
  return crypto.timingSafeEqual(a, b);
}

export async function isAdminAuthenticated(): Promise<boolean> {
  const cookieStore = await cookies();
  const token = cookieStore.get(ADMIN_COOKIE_NAME)?.value;
  return verifyAdminToken(token);
}

function safeEqual(input: string, expected: string): boolean {
  // Hash both values with SHA-256 so buffer lengths are always 32 bytes (no length leak)
  const a = crypto.createHash("sha256").update(input, "utf8").digest();
  const b = crypto.createHash("sha256").update(expected, "utf8").digest();
  return crypto.timingSafeEqual(a, b);
}

export function verifyAdminCredentials(email: string, password: string): boolean {
  const emailMatch = safeEqual(
    email.trim().toLowerCase(),
    getExpectedAdminEmail()
  );
  const passwordMatch = safeEqual(
    password.trim(),
    getExpectedAdminPassword()
  );
  return emailMatch && passwordMatch;
}
