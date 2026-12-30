import type { Metadata } from "next";
import { Suspense } from "react";
import { connection } from "next/server";
import { getAllBlogPosts } from "@/lib/storage";
import { BlogExplorer } from "@/components/BlogExplorer";

export const metadata: Metadata = {
  title: "Blog Interactif & Tutoriels",
  description:
    "Tutoriels informatiques pratiques, articles de réflexion numérique et espace de commentaires interactif par TECHUNIV.",
};

async function BlogList() {
  await connection();
  const posts = await getAllBlogPosts();
  return <BlogExplorer posts={posts} />;
}

export default function BlogPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 space-y-10">
      <div className="max-w-3xl space-y-3">
        <p className="text-xs font-semibold uppercase tracking-widest text-sky-700">
          Publications &amp; Tutoriels
        </p>
        <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-950">
          Tutoriels informatiques &amp; réflexions numériques
        </h1>
        <p className="text-base leading-relaxed text-slate-600">
          Des guides techniques concrets, des retours d&apos;architecture et des
          analyses autour de la transformation digitale. Chaque article dispose
          d&apos;un espace de commentaires interactif pour prolonger la discussion.
        </p>
      </div>

      <Suspense
        fallback={
          <div className="py-12 text-center text-sm text-slate-500">
            Chargement des publications...
          </div>
        }
      >
        <BlogList />
      </Suspense>
    </div>
  );
}
