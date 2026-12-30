import fs from "node:fs/promises";
import path from "node:path";
import os from "node:os";
import {
  BLOG_POSTS,
  INITIAL_COMMENTS,
  type BlogComment,
  type BlogPost,
} from "@/data/blog";
import { PROJECTS, type ProjectItem } from "@/data/projects";
import { RD_PROJECTS, type RdProject } from "@/data/rd";
import { FREELANCER_PROFILE } from "@/data/freelancer";

const STORE_DIR = path.join(os.tmpdir(), "techuniv-store");

async function readJsonFile<T>(filename: string, fallback: T): Promise<T> {
  try {
    const filePath = path.join(STORE_DIR, filename);
    const raw = await fs.readFile(filePath, "utf8");
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

async function writeJsonFile<T>(filename: string, data: T): Promise<void> {
  try {
    await fs.mkdir(STORE_DIR, { recursive: true });
    const filePath = path.join(STORE_DIR, filename);
    await fs.writeFile(filePath, JSON.stringify(data, null, 2), "utf8");
  } catch {
    // Graceful fallback in read-only environments
  }
}

/* ---------------- COMMENTS ---------------- */

let memoryComments: BlogComment[] | null = null;

async function ensureComments(): Promise<BlogComment[]> {
  if (!memoryComments) {
    memoryComments = await readJsonFile<BlogComment[]>(
      "comments.json",
      INITIAL_COMMENTS
    );
  }
  return memoryComments;
}

export async function getAllComments(): Promise<BlogComment[]> {
  const all = await ensureComments();
  return [...all].sort((a, b) => b.createdAt.localeCompare(a.createdAt));
}

export async function getCommentsBySlug(slug: string): Promise<BlogComment[]> {
  const all = await ensureComments();
  return all
    .filter((c) => c.slug === slug)
    .sort((a, b) => b.createdAt.localeCompare(a.createdAt));
}

export async function addComment(comment: BlogComment): Promise<BlogComment> {
  const all = await ensureComments();
  memoryComments = [comment, ...all];
  await writeJsonFile("comments.json", memoryComments);
  return comment;
}

export async function likeComment(commentId: string): Promise<BlogComment | null> {
  const all = await ensureComments();
  let updated: BlogComment | null = null;
  memoryComments = all.map((c) => {
    if (c.id === commentId) {
      updated = { ...c, likes: c.likes + 1 };
      return updated;
    }
    return c;
  });
  if (updated) {
    await writeJsonFile("comments.json", memoryComments);
  }
  return updated;
}

export async function deleteComment(commentId: string): Promise<boolean> {
  const all = await ensureComments();
  const next = all.filter((c) => c.id !== commentId && c.parentId !== commentId);
  if (next.length === all.length) return false;
  memoryComments = next;
  await writeJsonFile("comments.json", memoryComments);
  return true;
}

/* ---------------- SUBMISSIONS ---------------- */

export type SubmissionStatus = "nouveau" | "en_cours" | "traite" | "archive";

export interface StoredSubmission {
  reference: string;
  type: "client-need" | "elearning";
  status?: SubmissionStatus;
  createdAt: string;
  payload: Record<string, unknown>;
}

let memorySubmissions: StoredSubmission[] | null = null;

async function ensureSubmissions(): Promise<StoredSubmission[]> {
  if (!memorySubmissions) {
    memorySubmissions = await readJsonFile<StoredSubmission[]>(
      "submissions.json",
      []
    );
  }
  return memorySubmissions;
}

export async function saveSubmission(
  submission: StoredSubmission
): Promise<void> {
  const all = await ensureSubmissions();
  memorySubmissions = [
    { ...submission, status: submission.status || "nouveau" },
    ...all,
  ].slice(0, 200);
  await writeJsonFile("submissions.json", memorySubmissions);
}

export async function getAllSubmissions(): Promise<StoredSubmission[]> {
  const all = await ensureSubmissions();
  return [...all].sort((a, b) => b.createdAt.localeCompare(a.createdAt));
}

export async function updateSubmissionStatus(
  reference: string,
  status: SubmissionStatus
): Promise<StoredSubmission | null> {
  const all = await ensureSubmissions();
  let updated: StoredSubmission | null = null;
  memorySubmissions = all.map((sub) => {
    if (sub.reference === reference) {
      updated = { ...sub, status };
      return updated;
    }
    return sub;
  });
  if (updated) {
    await writeJsonFile("submissions.json", memorySubmissions);
  }
  return updated;
}

/* ---------------- BLOG CMS ---------------- */

let memoryPosts: BlogPost[] | null = null;

export async function getAllBlogPosts(): Promise<BlogPost[]> {
  if (!memoryPosts) {
    memoryPosts = await readJsonFile<BlogPost[]>("blog_posts.json", BLOG_POSTS);
  }
  return [...memoryPosts].sort((a, b) =>
    b.publishedAt.localeCompare(a.publishedAt)
  );
}

export async function getBlogPost(slug: string): Promise<BlogPost | undefined> {
  const all = await getAllBlogPosts();
  return all.find((p) => p.slug === slug);
}

export async function upsertBlogPost(post: BlogPost): Promise<BlogPost> {
  const all = await getAllBlogPosts();
  const exists = all.some((p) => p.slug === post.slug);
  memoryPosts = exists
    ? all.map((p) => (p.slug === post.slug ? post : p))
    : [post, ...all];
  await writeJsonFile("blog_posts.json", memoryPosts);
  return post;
}

export async function deleteBlogPost(slug: string): Promise<boolean> {
  const all = await getAllBlogPosts();
  const next = all.filter((p) => p.slug !== slug);
  if (next.length === all.length) return false;
  memoryPosts = next;
  await writeJsonFile("blog_posts.json", memoryPosts);
  return true;
}

/* ---------------- PROJECTS CMS ---------------- */

let memoryProjects: ProjectItem[] | null = null;

export async function getAllProjects(): Promise<ProjectItem[]> {
  if (!memoryProjects) {
    memoryProjects = await readJsonFile<ProjectItem[]>(
      "projects.json",
      PROJECTS
    );
  }
  return [...memoryProjects];
}

export async function upsertProject(
  project: ProjectItem
): Promise<ProjectItem> {
  const all = await getAllProjects();
  const exists = all.some((p) => p.id === project.id);
  memoryProjects = exists
    ? all.map((p) => (p.id === project.id ? project : p))
    : [project, ...all];
  await writeJsonFile("projects.json", memoryProjects);
  return project;
}

export async function deleteProject(id: string): Promise<boolean> {
  const all = await getAllProjects();
  const next = all.filter((p) => p.id !== id);
  if (next.length === all.length) return false;
  memoryProjects = next;
  await writeJsonFile("projects.json", memoryProjects);
  return true;
}

/* ---------------- R&D CMS ---------------- */

let memoryRd: RdProject[] | null = null;

export async function getAllRdProjects(): Promise<RdProject[]> {
  if (!memoryRd) {
    memoryRd = await readJsonFile<RdProject[]>("rd_projects.json", RD_PROJECTS);
  }
  return [...memoryRd];
}

export async function upsertRdProject(rd: RdProject): Promise<RdProject> {
  const all = await getAllRdProjects();
  const exists = all.some((r) => r.id === rd.id);
  memoryRd = exists
    ? all.map((r) => (r.id === rd.id ? rd : r))
    : [rd, ...all];
  await writeJsonFile("rd_projects.json", memoryRd);
  return rd;
}

export async function deleteRdProject(id: string): Promise<boolean> {
  const all = await getAllRdProjects();
  const next = all.filter((r) => r.id !== id);
  if (next.length === all.length) return false;
  memoryRd = next;
  await writeJsonFile("rd_projects.json", memoryRd);
  return true;
}

/* ---------------- FREELANCER PROFILE CMS ---------------- */

export type FreelancerProfile = typeof FREELANCER_PROFILE;
let memoryFreelancer: FreelancerProfile | null = null;

export async function getFreelancerProfile(): Promise<FreelancerProfile> {
  if (!memoryFreelancer) {
    memoryFreelancer = await readJsonFile<FreelancerProfile>(
      "freelancer.json",
      FREELANCER_PROFILE
    );
  }
  return memoryFreelancer;
}

export async function updateFreelancerProfile(
  profile: FreelancerProfile
): Promise<FreelancerProfile> {
  memoryFreelancer = profile;
  await writeJsonFile("freelancer.json", memoryFreelancer);
  return memoryFreelancer;
}

/* ---------------- SITE SETTINGS CMS ---------------- */

export interface SiteSettings {
  heroTagline: string;
  heroHeadlineStart: string;
  heroHeadlineAccent: string;
  heroHeadlineEnd: string;
  heroDescription: string;
  contactEmail: string;
  serviceZone: string;
  businessHours: string;
  responseSla: string;
}

const DEFAULT_SETTINGS: SiteSettings = {
  heroTagline: "Services Informatiques · R&D · Formations",
  heroHeadlineStart: "Accélérez votre ",
  heroHeadlineAccent: "transformation digitale",
  heroHeadlineEnd: " avec des solutions fiables.",
  heroDescription:
    "TECHUNIV accompagne les entreprises et les apprenants : développement d'applications sur mesure, recherche appliquée et formations en ligne ou hybrides.",
  contactEmail: "contact@techuniv.fr",
  serviceZone: "Afrique de l'Ouest & Europe · Présentiel & À distance",
  businessHours: "Lun – Sam · 08h30 – 19h00",
  responseSla: "24 à 48 h ouvrées",
};

let memorySettings: SiteSettings | null = null;

export async function getSiteSettings(): Promise<SiteSettings> {
  if (!memorySettings) {
    memorySettings = await readJsonFile<SiteSettings>(
      "site_settings.json",
      DEFAULT_SETTINGS
    );
  }
  return memorySettings;
}

export async function updateSiteSettings(
  settings: SiteSettings
): Promise<SiteSettings> {
  memorySettings = settings;
  await writeJsonFile("site_settings.json", memorySettings);
  return memorySettings;
}
