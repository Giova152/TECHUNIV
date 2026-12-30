import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { Suspense } from "react";
import { connection } from "next/server";
import { ArrowRight } from "lucide-react";
import { getFreelancerProfile } from "@/lib/storage";

export const metadata: Metadata = {
  title: "Mot du Freelancer",
  description:
    "Espace éditorial du fondateur de TECHUNIV : vision, expériences professionnelles, valeurs d'ingénierie et orientations stratégiques.",
};

async function FreelancerContent() {
  await connection();
  const profile = await getFreelancerProfile();

  return (
    <div className="mx-auto max-w-5xl px-4 py-14 sm:px-6 lg:px-8 space-y-14">
      {/* Header */}
      <header className="grid gap-8 lg:grid-cols-12 lg:items-center">
        <div className="lg:col-span-8 min-w-0 space-y-4">
          <p className="text-xs font-semibold uppercase tracking-widest text-sky-700">
            Espace éditorial · Mot du freelancer
          </p>
          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-slate-950 leading-tight">
            {profile.headline}
          </h1>
          <p className="text-sm font-medium text-slate-500">
            {profile.role} · {profile.location}
          </p>
        </div>
        <div className="lg:col-span-4 min-w-0">
          <div className="relative mx-auto max-w-xs aspect-[3/4] overflow-hidden rounded-3xl border border-slate-200 bg-slate-100 shadow-lg">
            <Image
              src="/images/founder-portrait.jpg"
              alt="Fondateur et ingénieur freelance TECHUNIV"
              fill
              priority
              sizes="(max-width: 1024px) 280px, 320px"
              className="object-cover"
            />
          </div>
        </div>
      </header>

      {/* Manifesto */}
      <section className="rounded-3xl border border-slate-200 bg-white p-7 sm:p-10 shadow-sm space-y-5">
        {profile.manifesto.map((paragraph, idx) => (
          <p
            key={idx}
            className="text-base leading-relaxed text-slate-700 first:text-lg first:font-medium first:text-slate-900"
          >
            {paragraph}
          </p>
        ))}
      </section>

      {/* Pillars */}
      <section className="space-y-6">
        <h2 className="text-2xl font-extrabold text-slate-950">
          Mes convictions d&apos;ingénierie et d&apos;accompagnement
        </h2>
        <div className="grid gap-5 md:grid-cols-3">
          {profile.pillars.map((pillar) => (
            <div
              key={pillar.title}
              className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
            >
              <h3 className="text-base font-bold text-slate-950">
                {pillar.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                {pillar.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Strategic Roadmap */}
      <section className="rounded-3xl bg-slate-950 p-7 sm:p-10 text-white space-y-6">
        <p className="text-xs font-semibold uppercase tracking-widest text-sky-400">
          Ambitions &amp; Orientations stratégiques
        </p>
        <div className="grid gap-6 md:grid-cols-3">
          {profile.strategicRoadmap.map((step) => (
            <div
              key={step.horizon}
              className="rounded-2xl border border-slate-800 bg-slate-900/70 p-5 space-y-2"
            >
              <span className="font-mono text-xs font-bold text-sky-400">
                {step.horizon}
              </span>
              <h3 className="text-base font-bold text-white">{step.title}</h3>
              <p className="text-xs sm:text-sm leading-relaxed text-slate-300">
                {step.detail}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Editorial Notes / Carnets de bord */}
      <section className="space-y-6">
        <h2 className="text-2xl font-extrabold text-slate-950">
          Carnets de bord &amp; retours d&apos;expérience
        </h2>

        <div className="space-y-4">
          {profile.notes.map((note) => (
            <article
              key={note.id}
              className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm space-y-2.5"
            >
              <div className="flex flex-wrap items-center gap-2 text-xs">
                <span className="font-semibold text-sky-700">{note.tag}</span>
                <span className="font-mono text-slate-400">· {note.date}</span>
              </div>
              <h3 className="text-lg font-bold text-slate-950">{note.title}</h3>
              <p className="text-sm font-medium text-slate-700">{note.excerpt}</p>
              <p className="text-sm leading-relaxed text-slate-600">{note.body}</p>
            </article>
          ))}
        </div>
      </section>

      {/* CTA */}
      <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-sky-200 bg-sky-50 p-6">
        <div>
          <h3 className="text-base font-bold text-slate-950">
            Envie d&apos;échanger sur un projet, une piste R&amp;D ou une formation ?
          </h3>
          <p className="text-sm text-slate-600">
            Discutons directement de vos objectifs.
          </p>
        </div>
        <div className="flex gap-3">
          <Link
            href="/besoins-clients"
            className="inline-flex items-center gap-2 rounded-full bg-slate-900 px-5 py-2.5 text-sm font-semibold text-white hover:bg-sky-700 transition-colors"
          >
            Me contacter
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </div>
  );
}

export default function MotDuFreelancerPage() {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-5xl px-4 py-16 text-center text-sm text-slate-500">
          Chargement...
        </div>
      }
    >
      <FreelancerContent />
    </Suspense>
  );
}
