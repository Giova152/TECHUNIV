import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { connection } from "next/server";
import { ArrowLeft, Clock, Calendar, Lightbulb, BookOpen } from "lucide-react";
import { BLOG_POSTS, getBlogPostBySlug } from "@/data/blog";
import { getBlogPost, getCommentsBySlug } from "@/lib/storage";
import { CommentSection } from "@/components/CommentSection";

export function generateStaticParams() {
  return BLOG_POSTS.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = (await getBlogPost(slug)) || getBlogPostBySlug(slug);
  if (!post) return { title: "Article introuvable" };
  return {
    title: post.title,
    description: post.excerpt,
  };
}

async function BlogPostBody({ slug }: { slug: string }) {
  await connection();
  const post = await getBlogPost(slug);

  if (!post) {
    notFound();
  }

  const initialComments = await getCommentsBySlug(post.slug);

  return (
    <article className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
      <Link
        href="/blog"
        className="inline-flex items-center gap-1.5 text-sm font-semibold text-slate-600 hover:text-sky-700 transition-colors"
      >
        <ArrowLeft className="h-4 w-4" />
        Retour au blog
      </Link>

      <header className="mt-6 space-y-5 border-b border-slate-200 pb-8">
        <div className="flex flex-wrap items-center gap-3 text-xs">
          <span
            className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 font-semibold ${
              post.category === "tutoriel"
                ? "bg-sky-50 text-sky-700"
                : "bg-indigo-50 text-indigo-700"
            }`}
          >
            {post.category === "tutoriel" ? (
              <BookOpen className="h-3.5 w-3.5" />
            ) : (
              <Lightbulb className="h-3.5 w-3.5" />
            )}
            {post.categoryLabel}
          </span>
          <span className="inline-flex items-center gap-1 text-slate-500">
            <Calendar className="h-3.5 w-3.5" />
            {new Date(post.publishedAt).toLocaleDateString("fr-FR", {
              day: "numeric",
              month: "long",
              year: "numeric",
            })}
          </span>
          <span className="inline-flex items-center gap-1 text-slate-500">
            <Clock className="h-3.5 w-3.5" />
            {post.readingTime} de lecture
          </span>
        </div>

        <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-950 leading-tight">
          {post.title}
        </h1>

        <p className="text-base sm:text-lg leading-relaxed text-slate-600">
          {post.excerpt}
        </p>

        <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
          <div className="text-xs">
            <div className="font-bold text-slate-900">{post.author.name}</div>
            <div className="text-slate-500">{post.author.role}</div>
          </div>
          <div className="flex flex-wrap gap-1.5">
            {post.tags.map((tag) => (
              <span
                key={tag}
                className="rounded-md bg-slate-100 px-2.5 py-1 font-mono text-xs text-slate-700"
              >
                #{tag}
              </span>
            ))}
          </div>
        </div>
      </header>

      {/* Article Body */}
      <div className="mt-10 space-y-10">
        {post.sections.map((section) => (
          <section key={section.heading} className="space-y-4">
            <h2 className="text-2xl font-bold text-slate-950">
              {section.heading}
            </h2>
            {section.paragraphs.map((p, idx) => (
              <p key={idx} className="text-base leading-relaxed text-slate-700">
                {p}
              </p>
            ))}

            {section.code && (
              <div className="overflow-hidden rounded-2xl border border-slate-800 bg-slate-950 text-slate-100 shadow-sm">
                <div className="flex items-center justify-between border-b border-slate-800 bg-slate-900 px-4 py-2 text-xs font-mono text-slate-400">
                  <span>{section.code.filename || section.code.language}</span>
                  <span className="uppercase">{section.code.language}</span>
                </div>
                <pre className="overflow-x-auto p-4 text-xs sm:text-sm font-mono leading-relaxed">
                  <code>{section.code.snippet}</code>
                </pre>
              </div>
            )}

            {section.callout && (
              <div className="rounded-2xl border-l-4 border-sky-500 bg-sky-50 p-4 text-sm leading-relaxed text-sky-950">
                {section.callout}
              </div>
            )}
          </section>
        ))}
      </div>

      {/* Interactive comments */}
      <CommentSection slug={post.slug} initialComments={initialComments} />
    </article>
  );
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-4xl px-4 py-16 text-center text-sm text-slate-500">
          Chargement de l&apos;article...
        </div>
      }
    >
      <BlogPostBody slug={slug} />
    </Suspense>
  );
}
