import {
  checkRateLimit,
  generateReference,
  getClientIp,
  readJsonBodyWithLimit,
  sanitizeText,
  verifySameOrigin,
} from "@/lib/security";
import { NextResponse } from "next/server";
import { z } from "zod";
import {
  addComment,
  getBlogPost,
  getCommentsBySlug,
  likeComment,
} from "@/lib/storage";

const createCommentSchema = z.object({
  slug: z.string().min(1).max(120),
  author: z.string().trim().min(2, "Veuillez saisir votre nom (2 caractères min.)").max(80),
  role: z.string().trim().max(80).optional(),
  content: z
    .string()
    .trim()
    .min(5, "Votre commentaire doit contenir au moins 5 caractères.")
    .max(1500, "Votre commentaire ne peut pas dépasser 1500 caractères."),
  parentId: z.string().max(60).optional(),
  website: z.string().max(100).optional(), // honeypot anti-spam
});

const likeSchema = z.object({
  commentId: z.string().min(1).max(80),
});

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const slug = searchParams.get("slug");

  if (!slug || !(await getBlogPost(slug))) {
    return NextResponse.json(
      { error: "Article introuvable." },
      { status: 404 }
    );
  }

  const comments = await getCommentsBySlug(slug);
  return NextResponse.json({ comments });
}

export async function POST(request: Request) {
  if (!verifySameOrigin(request)) {
    return NextResponse.json({ error: "Origine non autorisée." }, { status: 403 });
  }
  const ip = getClientIp(request);
  const rate = checkRateLimit(`comments:${ip}`, 10, 60_000);
  if (!rate.allowed) {
    return NextResponse.json(
      { error: "Trop de commentaires envoyés. Merci de patienter une minute." },
      { status: 429 }
    );
  }

  const bodyResult = await readJsonBodyWithLimit(request, 16_384);
  if (!bodyResult.ok) {
    return NextResponse.json({ error: bodyResult.error }, { status: bodyResult.status });
  }
  const body = bodyResult.data;

  const parsed = createCommentSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      {
        error: parsed.error.issues[0]?.message || "Données invalides.",
        issues: parsed.error.issues,
      },
      { status: 400 }
    );
  }

  // Silent rejection for bot honeypot
  if (parsed.data.website && parsed.data.website.trim().length > 0) {
    return NextResponse.json({ ok: true, ignored: true }, { status: 201 });
  }

  if (!(await getBlogPost(parsed.data.slug))) {
    return NextResponse.json(
      { error: "Article cible introuvable." },
      { status: 404 }
    );
  }

  const newComment = await addComment({
    id: generateReference("CMT"),
    slug: parsed.data.slug,
    author: sanitizeText(parsed.data.author, 80),
    role: parsed.data.role ? sanitizeText(parsed.data.role, 80) : undefined,
    content: sanitizeText(parsed.data.content, 1500),
    parentId: parsed.data.parentId || undefined,
    createdAt: new Date().toISOString(),
    likes: 0,
  });

  return NextResponse.json({ comment: newComment }, { status: 201 });
}

export async function PATCH(request: Request) {
  if (!verifySameOrigin(request)) {
    return NextResponse.json({ error: "Origine non autorisée." }, { status: 403 });
  }
  const ip = getClientIp(request);
  const rate = checkRateLimit(`like:${ip}`, 30, 60_000);
  if (!rate.allowed) {
    return NextResponse.json(
      { error: "Limite de requêtes atteinte." },
      { status: 429 }
    );
  }

  const bodyResult = await readJsonBodyWithLimit(request, 4_096);
  if (!bodyResult.ok) {
    return NextResponse.json({ error: bodyResult.error }, { status: bodyResult.status });
  }
  const body = bodyResult.data;

  const parsed = likeSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "Identifiant invalide." }, { status: 400 });
  }

  const updated = await likeComment(parsed.data.commentId);
  if (!updated) {
    return NextResponse.json(
      { error: "Commentaire introuvable." },
      { status: 404 }
    );
  }

  return NextResponse.json({ comment: updated });
}
