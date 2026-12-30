import { NextResponse } from "next/server";
import { z } from "zod";
import { isAdminAuthenticated } from "@/lib/admin-auth";
import { readJsonBodyWithLimit, verifySameOrigin } from "@/lib/security";
import {
  deleteBlogPost,
  deleteProject,
  deleteRdProject,
  getFreelancerProfile,
  updateFreelancerProfile,
  updateSiteSettings,
  upsertBlogPost,
  upsertProject,
  upsertRdProject,
} from "@/lib/storage";

const blogSchema = z.object({
  slug: z
    .string()
    .trim()
    .min(3)
    .max(120)
    .regex(/^[a-z0-9-]+$/, "Slug invalide (minuscules, chiffres et tirets)."),
  title: z.string().trim().min(5).max(160),
  excerpt: z.string().trim().min(10).max(500),
  category: z.enum(["tutoriel", "reflexion"]),
  readingTime: z.string().trim().min(2).max(20),
  tags: z.array(z.string().trim().min(1).max(30)).min(1).max(8),
  bodyParagraphs: z.array(z.string().trim().min(5)).min(1),
  sectionHeading: z.string().trim().min(3).max(160).optional(),
  publishedAt: z.string().optional(),
});

const projectSchema = z.object({
  id: z
    .string()
    .trim()
    .min(2)
    .max(80)
    .regex(/^[a-z0-9-]+$/),
  title: z.string().trim().min(2).max(120),
  subtitle: z.string().trim().min(4).max(180),
  clientSector: z.string().trim().min(2).max(80),
  category: z.enum(["SaaS & Data", "EdTech", "Cybersécurité", "IoT & Logistique"]),
  year: z.string().trim().min(4).max(10),
  summary: z.string().trim().min(15).max(800),
  challenge: z.string().trim().min(10).max(600),
  solution: z.string().trim().min(10).max(600),
  stack: z.array(z.string().trim().min(1).max(40)).min(1).max(10),
  demoKind: z.enum(["finpulse", "eduflow", "secumesh", "agrotrace"]),
});

const rdSchema = z.object({
  id: z
    .string()
    .trim()
    .min(2)
    .max(80)
    .regex(/^[a-z0-9-]+$/),
  code: z.string().trim().min(2).max(20),
  title: z.string().trim().min(4).max(160),
  axis: z.string().trim().min(3).max(100),
  status: z.enum(["En exploration", "Prototype", "Pilote"]),
  progress: z.number().int().min(0).max(100),
  problemStatement: z.string().trim().min(15).max(1000),
  hypothesis: z.string().trim().min(15).max(1000),
  experiments: z.array(z.string().trim().min(3)).min(1),
  nextMilestones: z.array(z.string().trim().min(3)).min(1),
  technologies: z.array(z.string().trim().min(1)).min(1),
});

const freelancerSchema = z.object({
  headline: z.string().trim().min(5).max(200),
  role: z.string().trim().min(5).max(160),
  location: z.string().trim().min(3).max(160),
  manifesto: z.array(z.string().trim().min(10)).min(1),
});

const settingsSchema = z.object({
  heroTagline: z.string().trim().min(3).max(120),
  heroHeadlineStart: z.string().trim().min(1).max(80),
  heroHeadlineAccent: z.string().trim().min(1).max(80),
  heroHeadlineEnd: z.string().trim().min(1).max(80),
  heroDescription: z.string().trim().min(15).max(500),
  contactEmail: z.string().trim().email(),
  serviceZone: z.string().trim().min(3).max(140),
  businessHours: z.string().trim().min(3).max(80),
  responseSla: z.string().trim().min(3).max(80),
});

export async function POST(request: Request) {
  if (!verifySameOrigin(request, true)) {
    return NextResponse.json({ error: "Origine non autorisée." }, { status: 403 });
  }
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "Non autorisé." }, { status: 401 });
  }

  const bodyResult = await readJsonBodyWithLimit(request, 65_536);
  if (!bodyResult.ok) {
    return NextResponse.json({ error: bodyResult.error }, { status: bodyResult.status });
  }
  const body = bodyResult.data as { entity?: string; data?: unknown };

  if (body.entity === "blog") {
    const parsed = blogSchema.safeParse(body.data);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || "Article invalide." },
        { status: 400 }
      );
    }
    const d = parsed.data;
    const saved = await upsertBlogPost({
      slug: d.slug,
      title: d.title,
      excerpt: d.excerpt,
      category: d.category,
      categoryLabel:
        d.category === "tutoriel"
          ? "Tutoriel informatique"
          : "Réflexion numérique",
      publishedAt: d.publishedAt || new Date().toISOString().slice(0, 10),
      readingTime: d.readingTime,
      author: {
        name: "Fondateur TECHUNIV",
        role: "Architecte Logiciel & Formateur",
      },
      tags: d.tags,
      sections: [
        {
          heading: d.sectionHeading || "Développement & Analyse",
          paragraphs: d.bodyParagraphs,
        },
      ],
    });
    return NextResponse.json({ post: saved });
  }

  if (body.entity === "project") {
    const parsed = projectSchema.safeParse(body.data);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || "Projet invalide." },
        { status: 400 }
      );
    }
    const d = parsed.data;
    const saved = await upsertProject({
      ...d,
      impactMetrics: [
        { label: "Délai optimisé", value: "-45 %" },
        { label: "Disponibilité", value: "99,9 %" },
        { label: "Satisfaction", value: "98 %" },
      ],
      demoCaption: `Aperçu interactif — ${d.title}`,
    });
    return NextResponse.json({ project: saved });
  }

  if (body.entity === "rd") {
    const parsed = rdSchema.safeParse(body.data);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || "Projet R&D invalide." },
        { status: 400 }
      );
    }
    const saved = await upsertRdProject(parsed.data);
    return NextResponse.json({ rdProject: saved });
  }

  if (body.entity === "freelancer") {
    const parsed = freelancerSchema.safeParse(body.data);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || "Profil invalide." },
        { status: 400 }
      );
    }
    const current = await getFreelancerProfile();
    const saved = await updateFreelancerProfile({
      ...current,
      headline: parsed.data.headline,
      role: parsed.data.role,
      location: parsed.data.location,
      manifesto: parsed.data.manifesto,
    });
    return NextResponse.json({ freelancer: saved });
  }

  if (body.entity === "settings") {
    const parsed = settingsSchema.safeParse(body.data);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || "Paramètres invalides." },
        { status: 400 }
      );
    }
    const saved = await updateSiteSettings(parsed.data);
    return NextResponse.json({ settings: saved });
  }

  return NextResponse.json({ error: "Entité inconnue." }, { status: 400 });
}

export async function DELETE(request: Request) {
  if (!verifySameOrigin(request, true)) {
    return NextResponse.json({ error: "Origine non autorisée." }, { status: 403 });
  }
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "Non autorisé." }, { status: 401 });
  }

  const bodyResult = await readJsonBodyWithLimit(request, 8_192);
  if (!bodyResult.ok) {
    return NextResponse.json({ error: bodyResult.error }, { status: bodyResult.status });
  }
  const body = bodyResult.data as { entity?: string; id?: string };

  if (!body.id) {
    return NextResponse.json({ error: "Identifiant requis." }, { status: 400 });
  }

  if (body.entity === "blog") {
    const ok = await deleteBlogPost(body.id);
    return NextResponse.json({ deleted: ok });
  }
  if (body.entity === "project") {
    const ok = await deleteProject(body.id);
    return NextResponse.json({ deleted: ok });
  }
  if (body.entity === "rd") {
    const ok = await deleteRdProject(body.id);
    return NextResponse.json({ deleted: ok });
  }

  return NextResponse.json({ error: "Entité inconnue." }, { status: 400 });
}
