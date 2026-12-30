import { NextResponse } from "next/server";
import { z } from "zod";
import { isAdminAuthenticated } from "@/lib/admin-auth";
import {
  deleteComment,
  getAllBlogPosts,
  getAllComments,
  getAllProjects,
  getAllRdProjects,
  getAllSubmissions,
  getFreelancerProfile,
  getSiteSettings,
  updateSubmissionStatus,
} from "@/lib/storage";

const updateStatusSchema = z.object({
  reference: z.string().min(4).max(40),
  status: z.enum(["nouveau", "en_cours", "traite", "archive"]),
});

const deleteCommentSchema = z.object({
  commentId: z.string().min(2).max(60),
});

export async function GET() {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "Non autorisé." }, { status: 401 });
  }

  const [
    submissions,
    comments,
    posts,
    projects,
    rdProjects,
    freelancer,
    settings,
  ] = await Promise.all([
    getAllSubmissions(),
    getAllComments(),
    getAllBlogPosts(),
    getAllProjects(),
    getAllRdProjects(),
    getFreelancerProfile(),
    getSiteSettings(),
  ]);

  return NextResponse.json({
    submissions,
    comments,
    posts,
    projects,
    rdProjects,
    freelancer,
    settings,
  });
}

export async function PATCH(request: Request) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "Non autorisé." }, { status: 401 });
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Corps JSON invalide." }, { status: 400 });
  }

  const parsed = updateStatusSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "Paramètres invalides." }, { status: 400 });
  }

  const updated = await updateSubmissionStatus(
    parsed.data.reference,
    parsed.data.status
  );
  if (!updated) {
    return NextResponse.json(
      { error: "Dossier introuvable." },
      { status: 404 }
    );
  }

  return NextResponse.json({ submission: updated });
}

export async function DELETE(request: Request) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "Non autorisé." }, { status: 401 });
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Corps JSON invalide." }, { status: 400 });
  }

  const parsed = deleteCommentSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "Identifiant invalide." }, { status: 400 });
  }

  const deleted = await deleteComment(parsed.data.commentId);
  if (!deleted) {
    return NextResponse.json(
      { error: "Commentaire introuvable." },
      { status: 404 }
    );
  }

  return NextResponse.json({ deleted: true });
}
