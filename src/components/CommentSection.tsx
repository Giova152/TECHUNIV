"use client";

import { useEffect, useState } from "react";
import {
  MessageSquare,
  ThumbsUp,
  Reply,
  Send,
  CheckCircle2,
  AlertCircle,
} from "lucide-react";
import type { BlogComment } from "@/data/blog";

export function CommentSection({
  slug,
  initialComments,
}: {
  slug: string;
  initialComments: BlogComment[];
}) {
  const storageKey = `techuniv:comments:${slug}`;
  const [comments, setComments] = useState<BlogComment[]>(initialComments);
  const [author, setAuthor] = useState("");
  const [role, setRole] = useState("");
  const [content, setContent] = useState("");
  const [website, setWebsite] = useState(""); // honeypot
  const [replyTo, setReplyTo] = useState<BlogComment | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [likedIds, setLikedIds] = useState<string[]>([]);
  const [feedback, setFeedback] = useState<{
    type: "success" | "error";
    message: string;
  } | null>(null);

  useEffect(() => {
    let active = true;
    async function load() {
      try {
        const res = await fetch(`/api/comments?slug=${encodeURIComponent(slug)}`);
        if (!res.ok) return;
        const data = (await res.json()) as { comments?: BlogComment[] };
        const serverComments = data.comments || [];
        let localComments: BlogComment[] = [];
        try {
          const raw = localStorage.getItem(storageKey);
          if (raw) localComments = JSON.parse(raw) as BlogComment[];
        } catch {
          // ignore storage errors
        }

        // Merge uniquely by id
        const map = new Map<string, BlogComment>();
        [...serverComments, ...localComments].forEach((c) => {
          if (!map.has(c.id)) map.set(c.id, c);
        });
        const merged = Array.from(map.values()).sort((a, b) =>
          b.createdAt.localeCompare(a.createdAt)
        );
        if (active) setComments(merged);
      } catch {
        // Keep initialComments on offline/network error
      }
    }
    load();
    return () => {
      active = false;
    };
  }, [slug, storageKey]);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setFeedback(null);
    setSubmitting(true);

    try {
      const res = await fetch("/api/comments", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          slug,
          author,
          role: role || undefined,
          content,
          parentId: replyTo?.id,
          website,
        }),
      });

      const data = (await res.json()) as {
        comment?: BlogComment;
        error?: string;
      };

      if (!res.ok || !data.comment) {
        setFeedback({
          type: "error",
          message: data.error || "Impossible de publier le commentaire.",
        });
        return;
      }

      const next = [data.comment, ...comments];
      setComments(next);
      try {
        localStorage.setItem(storageKey, JSON.stringify(next));
      } catch {
        // ignore storage quota errors
      }

      setAuthor("");
      setRole("");
      setContent("");
      setReplyTo(null);
      setFeedback({
        type: "success",
        message: "Votre commentaire a été publié avec succès !",
      });
    } catch {
      setFeedback({
        type: "error",
        message: "Erreur réseau. Merci de réessayer.",
      });
    } finally {
      setSubmitting(false);
    }
  }

  async function handleLike(commentId: string) {
    if (likedIds.includes(commentId)) return;
    setLikedIds((prev) => [...prev, commentId]);
    setComments((prev) =>
      prev.map((c) => (c.id === commentId ? { ...c, likes: c.likes + 1 } : c))
    );
    try {
      await fetch("/api/comments", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ commentId }),
      });
    } catch {
      // optimistic UI preserved
    }
  }

  const rootComments = comments.filter((c) => !c.parentId);
  const repliesByParent = comments.reduce<Record<string, BlogComment[]>>(
    (acc, c) => {
      if (c.parentId) {
        acc[c.parentId] = [...(acc[c.parentId] || []), c];
      }
      return acc;
    },
    {}
  );

  return (
    <section
      id="commentaires"
      className="mt-12 rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 shadow-sm"
    >
      <div className="flex items-center justify-between gap-4 border-b border-slate-100 pb-5">
        <div className="flex items-center gap-2.5">
          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-sky-50 text-sky-700">
            <MessageSquare className="h-5 w-5" />
          </span>
          <div>
            <h2 className="text-xl font-bold text-slate-950">
              Espace commentaires ({comments.length})
            </h2>
            <p className="text-xs text-slate-500">
              Partagez votre retour d&apos;expérience, posez une question technique ou
              réagissez à cet article.
            </p>
          </div>
        </div>
      </div>

      {/* Comment form */}
      <form onSubmit={handleSubmit} className="mt-6 space-y-4">
        {replyTo && (
          <div className="flex items-center justify-between rounded-xl bg-sky-50 px-3.5 py-2 text-xs text-sky-800 border border-sky-200">
            <span>
              En réponse à <strong>{replyTo.author}</strong>
            </span>
            <button
              type="button"
              onClick={() => setReplyTo(null)}
              className="font-semibold underline hover:text-sky-950"
            >
              Annuler
            </button>
          </div>
        )}

        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label
              htmlFor="comment-author"
              className="block text-xs font-semibold text-slate-700"
            >
              Votre nom *
            </label>
            <input
              id="comment-author"
              type="text"
              required
              minLength={2}
              maxLength={80}
              value={author}
              onChange={(e) => setAuthor(e.target.value)}
              placeholder="Ex. Thomas Martin"
              className="mt-1.5 w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-900 focus:border-sky-500 focus:bg-white focus:outline-none"
            />
          </div>
          <div>
            <label
              htmlFor="comment-role"
              className="block text-xs font-semibold text-slate-700"
            >
              Fonction / Profil (optionnel)
            </label>
            <input
              id="comment-role"
              type="text"
              maxLength={80}
              value={role}
              onChange={(e) => setRole(e.target.value)}
              placeholder="Ex. Développeur, Étudiant, Dirigeant PME"
              className="mt-1.5 w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-900 focus:border-sky-500 focus:bg-white focus:outline-none"
            />
          </div>
        </div>

        {/* Anti-spam honeypot */}
        <input
          type="text"
          name="website"
          tabIndex={-1}
          autoComplete="off"
          value={website}
          onChange={(e) => setWebsite(e.target.value)}
          className="hidden"
          aria-hidden="true"
        />

        <div>
          <label
            htmlFor="comment-content"
            className="block text-xs font-semibold text-slate-700"
          >
            Votre commentaire *
          </label>
          <textarea
            id="comment-content"
            required
            minLength={5}
            maxLength={1500}
            rows={4}
            value={content}
            onChange={(e) => setContent(e.target.value)}
            placeholder="Votre réaction, question ou retour technique..."
            className="mt-1.5 w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-900 focus:border-sky-500 focus:bg-white focus:outline-none"
          />
        </div>

        {feedback && (
          <div
            className={`flex items-center gap-2 rounded-xl px-4 py-3 text-sm ${
              feedback.type === "success"
                ? "bg-emerald-50 text-emerald-800 border border-emerald-200"
                : "bg-rose-50 text-rose-800 border border-rose-200"
            }`}
          >
            {feedback.type === "success" ? (
              <CheckCircle2 className="h-4 w-4 shrink-0" />
            ) : (
              <AlertCircle className="h-4 w-4 shrink-0" />
            )}
            {feedback.message}
          </div>
        )}

        <div className="flex justify-end">
          <button
            type="submit"
            disabled={submitting}
            className="inline-flex items-center gap-2 rounded-xl bg-slate-900 px-5 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-sky-700 disabled:opacity-60 transition-colors"
          >
            <Send className="h-4 w-4" />
            {submitting ? "Publication..." : "Publier le commentaire"}
          </button>
        </div>
      </form>

      {/* Comments list */}
      <div className="mt-8 space-y-5">
        {rootComments.length === 0 ? (
          <p className="rounded-xl bg-slate-50 p-6 text-center text-sm text-slate-500">
            Soyez le premier à réagir à cette publication.
          </p>
        ) : (
          rootComments.map((comment) => (
            <div
              key={comment.id}
              className="rounded-xl border border-slate-200/80 bg-slate-50/70 p-4 sm:p-5"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2.5">
                  <div className="flex h-8 w-8 items-center justify-center rounded-full bg-slate-900 text-xs font-bold text-white">
                    {comment.author.slice(0, 2).toUpperCase()}
                  </div>
                  <div>
                    <div className="text-sm font-bold text-slate-950">
                      {comment.author}
                    </div>
                    {comment.role && (
                      <div className="text-xs text-slate-500">{comment.role}</div>
                    )}
                  </div>
                </div>
                <span className="text-xs text-slate-400">
                  {new Date(comment.createdAt).toLocaleDateString("fr-FR", {
                    day: "numeric",
                    month: "short",
                    year: "numeric",
                  })}
                </span>
              </div>

              <p className="mt-3 text-sm leading-relaxed text-slate-700 whitespace-pre-line">
                {comment.content}
              </p>

              <div className="mt-3.5 flex items-center gap-4 text-xs">
                <button
                  type="button"
                  onClick={() => handleLike(comment.id)}
                  className={`inline-flex items-center gap-1.5 font-medium transition-colors ${
                    likedIds.includes(comment.id)
                      ? "text-sky-700"
                      : "text-slate-500 hover:text-slate-900"
                  }`}
                >
                  <ThumbsUp className="h-3.5 w-3.5" />
                  Utile ({comment.likes})
                </button>
                <button
                  type="button"
                  onClick={() => setReplyTo(comment)}
                  className="inline-flex items-center gap-1.5 font-medium text-slate-500 hover:text-sky-700 transition-colors"
                >
                  <Reply className="h-3.5 w-3.5" />
                  Répondre
                </button>
              </div>

              {/* Nested replies */}
              {repliesByParent[comment.id]?.length ? (
                <div className="mt-4 space-y-3 border-l-2 border-sky-200 pl-4">
                  {repliesByParent[comment.id].map((reply) => (
                    <div
                      key={reply.id}
                      className="rounded-lg bg-white p-3.5 border border-slate-200/70"
                    >
                      <div className="flex items-center justify-between text-xs">
                        <span className="font-bold text-slate-900">
                          {reply.author}
                          {reply.role ? (
                            <span className="ml-1.5 font-normal text-slate-500">
                              · {reply.role}
                            </span>
                          ) : null}
                        </span>
                        <span className="text-slate-400">
                          {new Date(reply.createdAt).toLocaleDateString("fr-FR")}
                        </span>
                      </div>
                      <p className="mt-1.5 text-sm text-slate-700">
                        {reply.content}
                      </p>
                    </div>
                  ))}
                </div>
              ) : null}
            </div>
          ))
        )}
      </div>
    </section>
  );
}
