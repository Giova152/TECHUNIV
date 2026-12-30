"use client";

import Link from "next/link";
import { useCallback, useEffect, useState } from "react";
import {
  LogOut,
  RefreshCw,
  Trash2,
  ExternalLink,
  AlertCircle,
  Plus,
  CheckCircle2,
  Save,
  Eye,
  EyeOff,
  ArrowLeft,
} from "lucide-react";
import { TechunivLogo } from "./TechunivLogo";
import type { BlogComment, BlogPost } from "@/data/blog";
import type { ProjectItem } from "@/data/projects";
import type { RdProject } from "@/data/rd";
import type {
  FreelancerProfile,
  SiteSettings,
  StoredSubmission,
  SubmissionStatus,
} from "@/lib/storage";

type AdminTab =
  | "clients"
  | "elearning"
  | "blog"
  | "projects"
  | "rd"
  | "freelancer"
  | "settings";

const STATUS_STYLES: Record<SubmissionStatus, string> = {
  nouveau: "bg-sky-50 text-sky-700 border-sky-200",
  en_cours: "bg-amber-50 text-amber-700 border-amber-200",
  traite: "bg-emerald-50 text-emerald-700 border-emerald-200",
  archive: "bg-slate-100 text-slate-600 border-slate-200",
};

function slugify(value: string): string {
  return value
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "")
    .slice(0, 80);
}

export function TnAdminDashboard({
  initialAuthenticated,
}: {
  initialAuthenticated: boolean;
}) {
  const [authenticated, setAuthenticated] = useState(initialAuthenticated);
  const [loginEmail, setLoginEmail] = useState("");
  const [loginPassword, setLoginPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [authError, setAuthError] = useState<string | null>(null);
  const [authLoading, setAuthLoading] = useState(false);

  const [tab, setTab] = useState<AdminTab>("clients");
  const [submissions, setSubmissions] = useState<StoredSubmission[]>([]);
  const [comments, setComments] = useState<BlogComment[]>([]);
  const [posts, setPosts] = useState<BlogPost[]>([]);
  const [projects, setProjects] = useState<ProjectItem[]>([]);
  const [rdProjects, setRdProjects] = useState<RdProject[]>([]);
  const [freelancer, setFreelancer] = useState<FreelancerProfile | null>(null);
  const [settings, setSettings] = useState<SiteSettings | null>(null);

  const [loadingData, setLoadingData] = useState(false);
  const [search, setSearch] = useState("");
  const [toast, setToast] = useState<string | null>(null);

  // New Blog Post form state
  const [postTitle, setPostTitle] = useState("");
  const [postExcerpt, setPostExcerpt] = useState("");
  const [postCategory, setPostCategory] = useState<"tutoriel" | "reflexion">("tutoriel");
  const [postTags, setPostTags] = useState("Next.js, TypeScript");
  const [postBody, setPostBody] = useState("");

  // New Project form state
  const [projTitle, setProjTitle] = useState("");
  const [projSubtitle, setProjSubtitle] = useState("");
  const [projSector, setProjSector] = useState("PME & Services");
  const [projCategory, setProjCategory] = useState<ProjectItem["category"]>("SaaS & Data");
  const [projSummary, setProjSummary] = useState("");
  const [projDemo, setProjDemo] = useState<ProjectItem["demoKind"]>("finpulse");

  // New R&D form state
  const [rdCode, setRdCode] = useState("R&D-05");
  const [rdTitle, setRdTitle] = useState("");
  const [rdAxis, setRdAxis] = useState("IA & Automatisation");
  const [rdStatus, setRdStatus] = useState<RdProject["status"]>("Prototype");
  const [rdProgress, setRdProgress] = useState(40);
  const [rdProblem, setRdProblem] = useState("");
  const [rdHypothesis, setRdHypothesis] = useState("");

  function showToast(msg: string) {
    setToast(msg);
    setTimeout(() => setToast(null), 3500);
  }

  const applyServerData = useCallback(
    (data: {
      submissions?: StoredSubmission[];
      comments?: BlogComment[];
      posts?: BlogPost[];
      projects?: ProjectItem[];
      rdProjects?: RdProject[];
      freelancer?: FreelancerProfile;
      settings?: SiteSettings;
    }) => {
      setSubmissions(data.submissions || []);
      setComments(data.comments || []);
      setPosts(data.posts || []);
      setProjects(data.projects || []);
      setRdProjects(data.rdProjects || []);
      if (data.freelancer) setFreelancer(data.freelancer);
      if (data.settings) setSettings(data.settings);
    },
    []
  );

  const loadData = useCallback(async () => {
    setLoadingData(true);
    try {
      const res = await fetch("/api/tnadmin/data");
      if (res.status === 401) {
        setAuthenticated(false);
        return;
      }
      if (!res.ok) return;
      const data = await res.json();
      applyServerData(data);
    } finally {
      setLoadingData(false);
    }
  }, [applyServerData]);

  useEffect(() => {
    if (!authenticated) return;
    let cancelled = false;
    async function fetchInitial() {
      try {
        const res = await fetch("/api/tnadmin/data");
        if (cancelled) return;
        if (res.status === 401) {
          setAuthenticated(false);
          return;
        }
        if (!res.ok) return;
        const data = await res.json();
        if (!cancelled) applyServerData(data);
      } catch {
        // ignore transient network errors
      }
    }
    fetchInitial();
    return () => {
      cancelled = true;
    };
  }, [authenticated, applyServerData]);

  async function handleLogin(e: React.FormEvent) {
    e.preventDefault();
    setAuthError(null);
    setAuthLoading(true);
    try {
      const res = await fetch("/api/tnadmin/auth", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: loginEmail,
          password: loginPassword,
        }),
      });
      const data = (await res.json()) as {
        authenticated?: boolean;
        error?: string;
      };
      if (!res.ok || !data.authenticated) {
        setAuthError(data.error || "Connexion refusée.");
        return;
      }
      setLoginPassword("");
      setAuthenticated(true);
    } catch {
      setAuthError("Erreur réseau lors de l'authentification.");
    } finally {
      setAuthLoading(false);
    }
  }

  async function handleLogout() {
    await fetch("/api/tnadmin/auth", { method: "DELETE" });
    setAuthenticated(false);
  }

  async function handleStatusChange(reference: string, status: SubmissionStatus) {
    setSubmissions((prev) =>
      prev.map((s) => (s.reference === reference ? { ...s, status } : s))
    );
    await fetch("/api/tnadmin/data", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ reference, status }),
    });
    showToast(`Statut du dossier ${reference} mis à jour.`);
  }

  async function handleDeleteComment(commentId: string) {
    setComments((prev) =>
      prev.filter((c) => c.id !== commentId && c.parentId !== commentId)
    );
    await fetch("/api/tnadmin/data", {
      method: "DELETE",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ commentId }),
    });
    showToast("Commentaire supprimé.");
  }

  async function handleCreatePost(e: React.FormEvent) {
    e.preventDefault();
    const slug = slugify(postTitle);
    const res = await fetch("/api/tnadmin/cms", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        entity: "blog",
        data: {
          slug,
          title: postTitle,
          excerpt: postExcerpt,
          category: postCategory,
          readingTime: "5 min",
          tags: postTags
            .split(",")
            .map((t) => t.trim())
            .filter(Boolean),
          bodyParagraphs: postBody
            .split("\n")
            .map((p) => p.trim())
            .filter(Boolean),
        },
      }),
    });
    if (res.ok) {
      setPostTitle("");
      setPostExcerpt("");
      setPostBody("");
      await loadData();
      showToast("Article publié sur le blog !");
    }
  }

  async function handleDeleteCms(entity: "blog" | "project" | "rd", id: string) {
    const res = await fetch("/api/tnadmin/cms", {
      method: "DELETE",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ entity, id }),
    });
    if (res.ok) {
      await loadData();
      showToast("Élément supprimé.");
    }
  }

  async function handleCreateProject(e: React.FormEvent) {
    e.preventDefault();
    const id = slugify(projTitle);
    const res = await fetch("/api/tnadmin/cms", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        entity: "project",
        data: {
          id,
          title: projTitle,
          subtitle: projSubtitle,
          clientSector: projSector,
          category: projCategory,
          year: "2026",
          summary: projSummary,
          challenge: "Moderniser les flux métiers et accélérer le pilotage.",
          solution: "Plateforme web Next.js sécurisée et tableau de bord temps réel.",
          stack: ["Next.js", "TypeScript", "Tailwind CSS"],
          demoKind: projDemo,
        },
      }),
    });
    if (res.ok) {
      setProjTitle("");
      setProjSubtitle("");
      setProjSummary("");
      await loadData();
      showToast("Réalisation ajoutée !");
    }
  }

  async function handleCreateRd(e: React.FormEvent) {
    e.preventDefault();
    const id = slugify(rdTitle);
    const res = await fetch("/api/tnadmin/cms", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        entity: "rd",
        data: {
          id,
          code: rdCode,
          title: rdTitle,
          axis: rdAxis,
          status: rdStatus,
          progress: Number(rdProgress),
          problemStatement: rdProblem,
          hypothesis: rdHypothesis,
          experiments: ["Prototypage interne et évaluation terrain."],
          nextMilestones: ["Validation pilote avec partenaire."],
          technologies: ["TypeScript", "Next.js", "IA"],
        },
      }),
    });
    if (res.ok) {
      setRdTitle("");
      setRdProblem("");
      setRdHypothesis("");
      await loadData();
      showToast("Projet R&D publié !");
    }
  }

  async function handleSaveFreelancer(e: React.FormEvent) {
    e.preventDefault();
    if (!freelancer) return;
    const res = await fetch("/api/tnadmin/cms", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        entity: "freelancer",
        data: {
          headline: freelancer.headline,
          role: freelancer.role,
          location: freelancer.location,
          manifesto: freelancer.manifesto,
        },
      }),
    });
    if (res.ok) {
      showToast("Mot du freelancer mis à jour sur tout le site !");
    }
  }

  async function handleSaveSettings(e: React.FormEvent) {
    e.preventDefault();
    if (!settings) return;
    const res = await fetch("/api/tnadmin/cms", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        entity: "settings",
        data: settings,
      }),
    });
    if (res.ok) {
      showToast("Paramètres globaux enregistrés !");
    }
  }

  if (!authenticated) {
    return (
      <div className="mx-auto max-w-md py-10 sm:py-16 space-y-6">
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-500 hover:text-slate-900 transition-colors"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Retour au site TECHUNIV
        </Link>

        <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm space-y-6">
          <div className="space-y-3">
            <div className="flex items-center gap-2.5">
              <TechunivLogo className="h-9 w-9 shrink-0" />
              <span className="text-lg font-black tracking-tight text-slate-950">
                TECH<span className="text-sky-600">UNIV</span>
              </span>
            </div>
            <div>
              <h1 className="text-2xl font-extrabold text-slate-950">
                Connexion administrateur
              </h1>
              <p className="mt-1 text-sm text-slate-600">
                Connectez-vous avec votre email et mot de passe administrateur
                pour gérer la plateforme.
              </p>
            </div>
          </div>

          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label
                htmlFor="admin-email"
                className="block text-xs font-semibold text-slate-700"
              >
                Email administrateur
              </label>
              <input
                id="admin-email"
                type="email"
                required
                autoComplete="email"
                value={loginEmail}
                onChange={(e) => setLoginEmail(e.target.value)}
                placeholder="admin@techuniv.fr"
                className="mt-1.5 w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-900 focus:border-sky-500 focus:bg-white focus:outline-none"
              />
            </div>

            <div>
              <label
                htmlFor="admin-password"
                className="block text-xs font-semibold text-slate-700"
              >
                Mot de passe
              </label>
              <div className="relative mt-1.5">
                <input
                  id="admin-password"
                  type={showPassword ? "text" : "password"}
                  required
                  autoComplete="current-password"
                  value={loginPassword}
                  onChange={(e) => setLoginPassword(e.target.value)}
                  placeholder="••••••••••••"
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 py-2.5 pl-3.5 pr-10 text-sm text-slate-900 focus:border-sky-500 focus:bg-white focus:outline-none"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((v) => !v)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700"
                  aria-label={
                    showPassword
                      ? "Masquer le mot de passe"
                      : "Afficher le mot de passe"
                  }
                >
                  {showPassword ? (
                    <EyeOff className="h-4 w-4" />
                  ) : (
                    <Eye className="h-4 w-4" />
                  )}
                </button>
              </div>
            </div>

            {authError && (
              <div className="flex items-center gap-2 rounded-xl border border-rose-200 bg-rose-50 px-3.5 py-2.5 text-xs text-rose-800">
                <AlertCircle className="h-4 w-4 shrink-0" />
                {authError}
              </div>
            )}

            <button
              type="submit"
              disabled={authLoading}
              className="w-full rounded-full bg-slate-900 px-5 py-3 text-sm font-semibold text-white hover:bg-sky-700 disabled:opacity-60 transition-colors"
            >
              {authLoading ? "Connexion..." : "Se connecter"}
            </button>
          </form>
        </div>
      </div>
    );
  }

  const q = search.trim().toLowerCase();
  const clientNeeds = submissions.filter((s) => s.type === "client-need");
  const elearningRequests = submissions.filter((s) => s.type === "elearning");

  const filteredClients = clientNeeds.filter((item) =>
    !q ? true : JSON.stringify(item).toLowerCase().includes(q)
  );
  const filteredElearning = elearningRequests.filter((item) =>
    !q ? true : JSON.stringify(item).toLowerCase().includes(q)
  );

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 pb-6">
        <div>
          <p className="text-xs font-semibold uppercase tracking-widest text-sky-700">
            Contrôle total · /tnadmin
          </p>
          <h1 className="mt-1 text-2xl sm:text-3xl font-extrabold text-slate-950">
            Console d&apos;administration TECHUNIV
          </h1>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-white px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50"
          >
            <ExternalLink className="h-3.5 w-3.5" />
            Voir le site
          </Link>
          <button
            type="button"
            onClick={loadData}
            disabled={loadingData}
            className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-white px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50"
          >
            <RefreshCw
              className={`h-3.5 w-3.5 ${loadingData ? "animate-spin" : ""}`}
            />
            Actualiser
          </button>
          <button
            type="button"
            onClick={handleLogout}
            className="inline-flex items-center gap-1.5 rounded-full bg-slate-900 px-4 py-2 text-xs font-semibold text-white hover:bg-slate-800"
          >
            <LogOut className="h-3.5 w-3.5" />
            Déconnexion
          </button>
        </div>
      </div>

      {toast && (
        <div className="flex items-center gap-2 rounded-2xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm font-medium text-emerald-800">
          <CheckCircle2 className="h-4 w-4 shrink-0" />
          {toast}
        </div>
      )}

      {/* KPI Cards */}
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        <div className="rounded-2xl border border-slate-200 bg-white p-5">
          <div className="text-xs font-medium text-slate-500">Besoins clients</div>
          <div className="mt-1 text-2xl font-extrabold text-slate-950">
            {clientNeeds.length}
          </div>
        </div>
        <div className="rounded-2xl border border-slate-200 bg-white p-5">
          <div className="text-xs font-medium text-slate-500">Demandes E-learning</div>
          <div className="mt-1 text-2xl font-extrabold text-slate-950">
            {elearningRequests.length}
          </div>
        </div>
        <div className="rounded-2xl border border-slate-200 bg-white p-5">
          <div className="text-xs font-medium text-slate-500">Articles &amp; Commentaires</div>
          <div className="mt-1 text-2xl font-extrabold text-slate-950">
            {posts.length} · {comments.length}
          </div>
        </div>
        <div className="rounded-2xl border border-slate-200 bg-white p-5">
          <div className="text-xs font-medium text-slate-500">Projets &amp; R&amp;D</div>
          <div className="mt-1 text-2xl font-extrabold text-slate-950">
            {projects.length} · {rdProjects.length}
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-wrap gap-2">
          {[
            { id: "clients", label: `Clients (${clientNeeds.length})` },
            { id: "elearning", label: `E-learning (${elearningRequests.length})` },
            { id: "blog", label: `Blog & Avis (${posts.length})` },
            { id: "projects", label: `Réalisations (${projects.length})` },
            { id: "rd", label: `R&D (${rdProjects.length})` },
            { id: "freelancer", label: "Mot du freelancer" },
            { id: "settings", label: "Paramètres site" },
          ].map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setTab(item.id as AdminTab)}
              className={`rounded-full px-4 py-2 text-xs sm:text-sm font-semibold transition-colors ${
                tab === item.id
                  ? "bg-slate-900 text-white"
                  : "border border-slate-200 bg-white text-slate-700 hover:bg-slate-50"
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>

        {(tab === "clients" || tab === "elearning") && (
          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Filtrer par nom, email, référence..."
            className="w-full lg:w-64 rounded-full border border-slate-200 bg-white px-4 py-2 text-xs sm:text-sm text-slate-900 placeholder:text-slate-400 focus:border-sky-500 focus:outline-none"
          />
        )}
      </div>

      {/* TAB 1: CLIENTS */}
      {tab === "clients" && (
        <div className="space-y-3">
          {filteredClients.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-10 text-center text-sm text-slate-500">
              Aucune demande client enregistrée pour le moment.
            </div>
          ) : (
            filteredClients.map((sub) => {
              const p = sub.payload as Record<string, unknown>;
              const status = sub.status || "nouveau";
              return (
                <div
                  key={sub.reference}
                  className="rounded-2xl border border-slate-200 bg-white p-5 space-y-3"
                >
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div>
                      <span className="font-mono text-xs font-bold text-sky-700">
                        {sub.reference}
                      </span>
                      <h3 className="text-base font-bold text-slate-950">
                        {String(p.fullName || "Client")}{" "}
                        {p.company ? `· ${String(p.company)}` : ""}
                      </h3>
                      <p className="text-xs text-slate-500">
                        {String(p.email || "")} ·{" "}
                        {new Date(sub.createdAt).toLocaleString("fr-FR")}
                      </p>
                    </div>
                    <select
                      value={status}
                      onChange={(e) =>
                        handleStatusChange(
                          sub.reference,
                          e.target.value as SubmissionStatus
                        )
                      }
                      className={`rounded-full border px-3 py-1.5 text-xs font-semibold ${STATUS_STYLES[status]}`}
                    >
                      <option value="nouveau">Nouveau</option>
                      <option value="en_cours">En cours</option>
                      <option value="traite">Traité</option>
                      <option value="archive">Archivé</option>
                    </select>
                  </div>
                  <p className="text-sm text-slate-700 bg-slate-50 rounded-xl p-3.5 border border-slate-100">
                    {String(p.description || "")}
                  </p>
                </div>
              );
            })
          )}
        </div>
      )}

      {/* TAB 2: E-LEARNING */}
      {tab === "elearning" && (
        <div className="space-y-3">
          {filteredElearning.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-10 text-center text-sm text-slate-500">
              Aucune demande de formation enregistrée pour le moment.
            </div>
          ) : (
            filteredElearning.map((sub) => {
              const p = sub.payload as Record<string, unknown>;
              const status = sub.status || "nouveau";
              return (
                <div
                  key={sub.reference}
                  className="rounded-2xl border border-slate-200 bg-white p-5 space-y-3"
                >
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div>
                      <span className="font-mono text-xs font-bold text-sky-700">
                        {sub.reference}
                      </span>
                      <h3 className="text-base font-bold text-slate-950">
                        {String(p.fullName || "Candidat")}
                      </h3>
                      <p className="text-xs text-slate-500">
                        {String(p.email || "")} ·{" "}
                        {new Date(sub.createdAt).toLocaleString("fr-FR")}
                      </p>
                    </div>
                    <select
                      value={status}
                      onChange={(e) =>
                        handleStatusChange(
                          sub.reference,
                          e.target.value as SubmissionStatus
                        )
                      }
                      className={`rounded-full border px-3 py-1.5 text-xs font-semibold ${STATUS_STYLES[status]}`}
                    >
                      <option value="nouveau">Nouveau</option>
                      <option value="en_cours">En cours</option>
                      <option value="traite">Traité</option>
                      <option value="archive">Archivé</option>
                    </select>
                  </div>
                  <div className="flex flex-wrap gap-2 text-xs text-slate-600">
                    <span className="rounded-md bg-slate-100 px-2.5 py-1">
                      Domaine : {String(p.domain || "")}
                    </span>
                    <span className="rounded-md bg-slate-100 px-2.5 py-1">
                      Format : {String(p.format || "")}
                    </span>
                    <span className="rounded-md bg-slate-100 px-2.5 py-1">
                      Niveau : {String(p.level || "")}
                    </span>
                  </div>
                </div>
              );
            })
          )}
        </div>
      )}

      {/* TAB 3: BLOG + COMMENTS */}
      {tab === "blog" && (
        <div className="grid gap-8 lg:grid-cols-12">
          <form
            onSubmit={handleCreatePost}
            className="lg:col-span-5 min-w-0 rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 space-y-4 h-fit"
          >
            <h2 className="text-base font-bold text-slate-950 flex items-center gap-2">
              <Plus className="h-4 w-4 text-sky-600" />
              Publier un nouvel article
            </h2>
            <input
              type="text"
              required
              minLength={5}
              value={postTitle}
              onChange={(e) => setPostTitle(e.target.value)}
              placeholder="Titre de l'article"
              className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2 text-sm"
            />
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <select
                value={postCategory}
                onChange={(e) =>
                  setPostCategory(e.target.value as "tutoriel" | "reflexion")
                }
                className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm"
              >
                <option value="tutoriel">Tutoriel informatique</option>
                <option value="reflexion">Réflexion numérique</option>
              </select>
              <input
                type="text"
                value={postTags}
                onChange={(e) => setPostTags(e.target.value)}
                placeholder="Tags (séparés par ,)"
                className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm"
              />
            </div>
            <textarea
              required
              minLength={10}
              rows={2}
              value={postExcerpt}
              onChange={(e) => setPostExcerpt(e.target.value)}
              placeholder="Résumé court (excerpt)"
              className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2 text-sm"
            />
            <textarea
              required
              minLength={10}
              rows={5}
              value={postBody}
              onChange={(e) => setPostBody(e.target.value)}
              placeholder="Contenu de l'article (1 paragraphe par ligne)"
              className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2 text-sm"
            />
            <button
              type="submit"
              className="w-full rounded-full bg-sky-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-sky-700"
            >
              Publier sur le site
            </button>
          </form>

          <div className="lg:col-span-7 min-w-0 space-y-6">
            <div className="space-y-3">
              <h2 className="text-sm font-bold uppercase tracking-wider text-slate-500">
                Articles publiés ({posts.length})
              </h2>
              {posts.map((post) => (
                <div
                  key={post.slug}
                  className="flex items-center justify-between gap-4 rounded-2xl border border-slate-200 bg-white p-4"
                >
                  <div className="min-w-0">
                    <div className="text-xs font-semibold text-sky-700">
                      {post.categoryLabel} · {post.publishedAt}
                    </div>
                    <Link
                      href={`/blog/${post.slug}`}
                      className="text-sm font-bold text-slate-950 hover:text-sky-700 truncate block"
                    >
                      {post.title}
                    </Link>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleDeleteCms("blog", post.slug)}
                    className="shrink-0 rounded-full border border-rose-200 bg-rose-50 px-3 py-1.5 text-xs font-semibold text-rose-700 hover:bg-rose-100"
                  >
                    Supprimer
                  </button>
                </div>
              ))}
            </div>

            <div className="space-y-3">
              <h2 className="text-sm font-bold uppercase tracking-wider text-slate-500">
                Modération des commentaires ({comments.length})
              </h2>
              {comments.map((c) => (
                <div
                  key={c.id}
                  className="flex items-start justify-between gap-3 rounded-2xl border border-slate-200 bg-white p-4"
                >
                  <div className="text-xs space-y-1">
                    <div className="font-bold text-slate-950">
                      {c.author}{" "}
                      <span className="font-normal text-slate-500">
                        sur /{c.slug}
                      </span>
                    </div>
                    <p className="text-sm text-slate-700">{c.content}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleDeleteComment(c.id)}
                    className="shrink-0 rounded-full border border-rose-200 bg-rose-50 p-2 text-rose-700 hover:bg-rose-100"
                    title="Supprimer ce commentaire"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* TAB 4: PROJECTS */}
      {tab === "projects" && (
        <div className="grid gap-8 lg:grid-cols-12">
          <form
            onSubmit={handleCreateProject}
            className="lg:col-span-5 min-w-0 rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 space-y-4 h-fit"
          >
            <h2 className="text-base font-bold text-slate-950 flex items-center gap-2">
              <Plus className="h-4 w-4 text-sky-600" />
              Ajouter une réalisation
            </h2>
            <input
              type="text"
              required
              value={projTitle}
              onChange={(e) => setProjTitle(e.target.value)}
              placeholder="Nom du projet"
              className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2 text-sm"
            />
            <input
              type="text"
              required
              value={projSubtitle}
              onChange={(e) => setProjSubtitle(e.target.value)}
              placeholder="Sous-titre"
              className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2 text-sm"
            />
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <select
                value={projCategory}
                onChange={(e) =>
                  setProjCategory(e.target.value as ProjectItem["category"])
                }
                className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm"
              >
                <option value="SaaS & Data">SaaS &amp; Data</option>
                <option value="EdTech">EdTech</option>
                <option value="Cybersécurité">Cybersécurité</option>
                <option value="IoT & Logistique">IoT &amp; Logistique</option>
              </select>
              <select
                value={projDemo}
                onChange={(e) =>
                  setProjDemo(e.target.value as ProjectItem["demoKind"])
                }
                className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm"
              >
                <option value="finpulse">Démo Analytics</option>
                <option value="eduflow">Démo E-learning</option>
                <option value="secumesh">Démo Sécurité</option>
                <option value="agrotrace">Démo IoT</option>
              </select>
            </div>
            <input
              type="text"
              required
              value={projSector}
              onChange={(e) => setProjSector(e.target.value)}
              placeholder="Secteur client"
              className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2 text-sm"
            />
            <textarea
              required
              minLength={15}
              rows={4}
              value={projSummary}
              onChange={(e) => setProjSummary(e.target.value)}
              placeholder="Description du projet"
              className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2 text-sm"
            />
            <button
              type="submit"
              className="w-full rounded-full bg-sky-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-sky-700"
            >
              Ajouter au portfolio
            </button>
          </form>

          <div className="lg:col-span-7 min-w-0 space-y-3">
            {projects.map((proj) => (
              <div
                key={proj.id}
                className="flex items-center justify-between gap-4 rounded-2xl border border-slate-200 bg-white p-4"
              >
                <div>
                  <div className="text-xs font-semibold text-sky-700">
                    {proj.category} · {proj.clientSector}
                  </div>
                  <div className="text-sm font-bold text-slate-950">
                    {proj.title}
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <Link
                    href="/realisations"
                    className="rounded-full border border-slate-200 p-2 text-slate-600 hover:text-sky-700"
                  >
                    <ExternalLink className="h-3.5 w-3.5" />
                  </Link>
                  <button
                    type="button"
                    onClick={() => handleDeleteCms("project", proj.id)}
                    className="rounded-full border border-rose-200 bg-rose-50 px-3 py-1.5 text-xs font-semibold text-rose-700 hover:bg-rose-100"
                  >
                    Supprimer
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB 5: R&D */}
      {tab === "rd" && (
        <div className="grid gap-8 lg:grid-cols-12">
          <form
            onSubmit={handleCreateRd}
            className="lg:col-span-5 min-w-0 rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 space-y-4 h-fit"
          >
            <h2 className="text-base font-bold text-slate-950 flex items-center gap-2">
              <Plus className="h-4 w-4 text-sky-600" />
              Ajouter un axe R&amp;D
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <input
                type="text"
                required
                value={rdCode}
                onChange={(e) => setRdCode(e.target.value)}
                placeholder="Code (ex: R&D-05)"
                className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm"
              />
              <select
                value={rdStatus}
                onChange={(e) =>
                  setRdStatus(e.target.value as RdProject["status"])
                }
                className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm"
              >
                <option value="En exploration">En exploration</option>
                <option value="Prototype">Prototype</option>
                <option value="Pilote">Pilote</option>
              </select>
            </div>
            <input
              type="text"
              required
              value={rdTitle}
              onChange={(e) => setRdTitle(e.target.value)}
              placeholder="Titre du sujet de recherche"
              className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2 text-sm"
            />
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <input
                type="text"
                required
                value={rdAxis}
                onChange={(e) => setRdAxis(e.target.value)}
                placeholder="Axe technologique"
                className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm"
              />
              <input
                type="number"
                min={0}
                max={100}
                value={rdProgress}
                onChange={(e) => setRdProgress(Number(e.target.value))}
                className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm"
              />
            </div>
            <textarea
              required
              minLength={15}
              rows={3}
              value={rdProblem}
              onChange={(e) => setRdProblem(e.target.value)}
              placeholder="Problématique étudiée"
              className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2 text-sm"
            />
            <textarea
              required
              minLength={15}
              rows={3}
              value={rdHypothesis}
              onChange={(e) => setRdHypothesis(e.target.value)}
              placeholder="Hypothèse & piste d'innovation"
              className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2 text-sm"
            />
            <button
              type="submit"
              className="w-full rounded-full bg-sky-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-sky-700"
            >
              Publier en R&amp;D
            </button>
          </form>

          <div className="lg:col-span-7 min-w-0 space-y-3">
            {rdProjects.map((rd) => (
              <div
                key={rd.id}
                className="flex items-center justify-between gap-4 rounded-2xl border border-slate-200 bg-white p-4"
              >
                <div>
                  <div className="text-xs font-semibold text-sky-700">
                    {rd.code} · {rd.status} ({rd.progress}%)
                  </div>
                  <div className="text-sm font-bold text-slate-950">
                    {rd.title}
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => handleDeleteCms("rd", rd.id)}
                  className="shrink-0 rounded-full border border-rose-200 bg-rose-50 px-3 py-1.5 text-xs font-semibold text-rose-700 hover:bg-rose-100"
                >
                  Supprimer
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB 6: FREELANCER */}
      {tab === "freelancer" && freelancer && (
        <form
          onSubmit={handleSaveFreelancer}
          className="max-w-3xl rounded-2xl border border-slate-200 bg-white p-6 space-y-4"
        >
          <h2 className="text-lg font-bold text-slate-950">
            Éditer le Mot du Freelancer
          </h2>
          <div>
            <label className="block text-xs font-semibold text-slate-700">
              Titre éditorial (Headline)
            </label>
            <input
              type="text"
              required
              value={freelancer.headline}
              onChange={(e) =>
                setFreelancer({ ...freelancer, headline: e.target.value })
              }
              className="mt-1 w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2 text-sm"
            />
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="block text-xs font-semibold text-slate-700">
                Rôle / Titre
              </label>
              <input
                type="text"
                required
                value={freelancer.role}
                onChange={(e) =>
                  setFreelancer({ ...freelancer, role: e.target.value })
                }
                className="mt-1 w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700">
                Localisation / Périmètre
              </label>
              <input
                type="text"
                required
                value={freelancer.location}
                onChange={(e) =>
                  setFreelancer({ ...freelancer, location: e.target.value })
                }
                className="mt-1 w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2 text-sm"
              />
            </div>
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-700">
              Manifeste (1 paragraphe par ligne)
            </label>
            <textarea
              rows={6}
              required
              value={freelancer.manifesto.join("\n")}
              onChange={(e) =>
                setFreelancer({
                  ...freelancer,
                  manifesto: e.target.value.split("\n"),
                })
              }
              className="mt-1 w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2 text-sm"
            />
          </div>
          <button
            type="submit"
            className="inline-flex items-center gap-2 rounded-full bg-slate-900 px-6 py-2.5 text-sm font-semibold text-white hover:bg-sky-700"
          >
            <Save className="h-4 w-4" />
            Enregistrer les modifications
          </button>
        </form>
      )}

      {/* TAB 7: SITE SETTINGS */}
      {tab === "settings" && settings && (
        <form
          onSubmit={handleSaveSettings}
          className="max-w-3xl rounded-2xl border border-slate-200 bg-white p-6 space-y-4"
        >
          <h2 className="text-lg font-bold text-slate-950">
            Paramètres globaux &amp; Page d&apos;accueil
          </h2>
          <div>
            <label className="block text-xs font-semibold text-slate-700">
              Sur-titre Hero
            </label>
            <input
              type="text"
              required
              value={settings.heroTagline}
              onChange={(e) =>
                setSettings({ ...settings, heroTagline: e.target.value })
              }
              className="mt-1 w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2 text-sm"
            />
          </div>
          <div className="grid gap-3 sm:grid-cols-3">
            <div>
              <label className="block text-xs font-semibold text-slate-700">
                Titre (début)
              </label>
              <input
                type="text"
                required
                value={settings.heroHeadlineStart}
                onChange={(e) =>
                  setSettings({ ...settings, heroHeadlineStart: e.target.value })
                }
                className="mt-1 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700">
                Mot mis en valeur
              </label>
              <input
                type="text"
                required
                value={settings.heroHeadlineAccent}
                onChange={(e) =>
                  setSettings({
                    ...settings,
                    heroHeadlineAccent: e.target.value,
                  })
                }
                className="mt-1 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700">
                Titre (fin)
              </label>
              <input
                type="text"
                required
                value={settings.heroHeadlineEnd}
                onChange={(e) =>
                  setSettings({ ...settings, heroHeadlineEnd: e.target.value })
                }
                className="mt-1 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm"
              />
            </div>
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-700">
              Description Hero
            </label>
            <textarea
              rows={3}
              required
              value={settings.heroDescription}
              onChange={(e) =>
                setSettings({ ...settings, heroDescription: e.target.value })
              }
              className="mt-1 w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2 text-sm"
            />
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="block text-xs font-semibold text-slate-700">
                Email de contact
              </label>
              <input
                type="email"
                required
                value={settings.contactEmail}
                onChange={(e) =>
                  setSettings({ ...settings, contactEmail: e.target.value })
                }
                className="mt-1 w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700">
                Délai de réponse affiché
              </label>
              <input
                type="text"
                required
                value={settings.responseSla}
                onChange={(e) =>
                  setSettings({ ...settings, responseSla: e.target.value })
                }
                className="mt-1 w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2 text-sm"
              />
            </div>
          </div>
          <button
            type="submit"
            className="inline-flex items-center gap-2 rounded-full bg-slate-900 px-6 py-2.5 text-sm font-semibold text-white hover:bg-sky-700"
          >
            <Save className="h-4 w-4" />
            Enregistrer les paramètres
          </button>
        </form>
      )}
    </div>
  );
}
