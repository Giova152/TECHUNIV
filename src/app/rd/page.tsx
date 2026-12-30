import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { connection } from "next/server";
import { CheckCircle2, ArrowRight, Compass } from "lucide-react";
import { getAllRdProjects } from "@/lib/storage";

export const metadata: Metadata = {
  title: "Recherche & Développement",
  description:
    "Problématiques actuelles, expérimentations, innovations et pistes de développement au sein du laboratoire R&D de TECHUNIV.",
};

async function RdList() {
  await connection();
  const rdProjects = await getAllRdProjects();
  return (
    <div className="grid gap-8 lg:grid-cols-2">
      {rdProjects.map((item) => (
        <article
          key={item.id}
          className="min-w-0 flex flex-col justify-between rounded-3xl border border-slate-200 bg-white p-6 sm:p-8 shadow-sm space-y-6"
        >
          <div className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="font-mono text-xs font-bold text-sky-700">
                {item.code} · {item.axis}
              </span>
              <span
                className={`rounded-full px-3 py-1 text-xs font-semibold ${
                  item.status === "Pilote"
                    ? "bg-emerald-50 text-emerald-700"
                    : item.status === "Prototype"
                      ? "bg-sky-50 text-sky-700"
                      : "bg-amber-50 text-amber-700"
                }`}
              >
                {item.status}
              </span>
            </div>

            <h2 className="text-xl font-bold text-slate-950">{item.title}</h2>

            <div className="space-y-2.5 text-sm">
              <div className="rounded-xl bg-slate-50 p-4 border border-slate-100">
                <div className="text-xs font-bold uppercase tracking-wider text-slate-500">
                  Problématique étudiée
                </div>
                <p className="mt-1 text-slate-700 leading-relaxed">
                  {item.problemStatement}
                </p>
              </div>

              <div className="rounded-xl bg-sky-50/60 p-4 border border-sky-100">
                <div className="text-xs font-bold uppercase tracking-wider text-sky-800">
                  Hypothèse &amp; Innovation
                </div>
                <p className="mt-1 text-slate-700 leading-relaxed">
                  {item.hypothesis}
                </p>
              </div>
            </div>

            <div>
              <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">
                Expérimentations menées
              </h3>
              <ul className="space-y-1.5 text-sm text-slate-700">
                {item.experiments.map((exp) => (
                  <li key={exp} className="flex items-start gap-2">
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600 mt-0.5" />
                    <span>{exp}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">
                Prochaines pistes de développement
              </h3>
              <ul className="space-y-1.5 text-sm text-slate-600">
                {item.nextMilestones.map((m) => (
                  <li key={m} className="flex items-start gap-2">
                    <Compass className="h-4 w-4 shrink-0 text-indigo-500 mt-0.5" />
                    <span>{m}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="space-y-4 border-t border-slate-100 pt-5">
            <div>
              <div className="flex justify-between text-xs text-slate-500 mb-1.5">
                <span>Maturité du travail de recherche</span>
                <span className="font-mono font-bold text-slate-900">
                  {item.progress} %
                </span>
              </div>
              <div className="h-2 rounded-full bg-slate-100 overflow-hidden">
                <div
                  className="h-full rounded-full bg-sky-600"
                  style={{ width: `${item.progress}%` }}
                />
              </div>
            </div>

            <div className="flex flex-wrap gap-1.5">
              {item.technologies.map((tech) => (
                <span
                  key={tech}
                  className="rounded-md border border-slate-200 bg-slate-50 px-2.5 py-0.5 font-mono text-[11px] text-slate-600"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </article>
      ))}
    </div>
  );
}

export default function RdPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 space-y-12">
      <div className="max-w-3xl space-y-3">
        <p className="text-xs font-semibold uppercase tracking-widest text-sky-700">
          Laboratoire Recherche &amp; Développement
        </p>
        <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-950">
          Recherche, expérimentations &amp; pistes d&apos;innovation
        </h1>
        <p className="text-base leading-relaxed text-slate-600">
          La veille passive ne suffit pas. Chez TECHUNIV, nous consacrons un
          temps dédié à l&apos;exploration de problématiques concrètes — IA
          souveraine, éco-conception web, pédagogie adaptative et sécurité
          applicative — afin de transformer nos prototypes en avantages durables
          pour nos clients et apprenants.
        </p>
      </div>

      <Suspense
        fallback={
          <div className="py-12 text-center text-sm text-slate-500">
            Chargement des travaux R&amp;D...
          </div>
        }
      >
        <RdList />
      </Suspense>

      <div className="rounded-3xl bg-slate-950 p-8 sm:p-10 text-white flex flex-col sm:flex-row sm:items-center sm:justify-between gap-6">
        <div className="space-y-2 max-w-xl">
          <h2 className="text-2xl font-bold">
            Co-construire un pilote R&amp;D avec TECHUNIV
          </h2>
          <p className="text-sm text-slate-300">
            Vous avez une problématique technologique complexe ? Proposez un cas
            d&apos;usage pilote ou un prototype exploratoire.
          </p>
        </div>
        <Link
          href="/besoins-clients"
          className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-sky-500 px-6 py-3.5 text-sm font-semibold text-white hover:bg-sky-400 transition-colors"
        >
          Proposer une collaboration R&amp;D
          <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    </div>
  );
}
