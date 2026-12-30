import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { connection } from "next/server";
import { ArrowRight } from "lucide-react";
import { getAllProjects } from "@/lib/storage";
import { InteractiveProjectDemo } from "@/components/InteractiveProjectDemo";

export const metadata: Metadata = {
  title: "Réalisations & Démonstrations Interactives",
  description:
    "Découvrez les projets conçus par TECHUNIV avec démonstrations interactives en lecture automatique dès leur apparition à l'écran.",
};

async function ProjectsList() {
  await connection();
  const projects = await getAllProjects();
  return (
    <div className="space-y-10">
      {projects.map((project) => (
        <InteractiveProjectDemo key={project.id} project={project} />
      ))}
    </div>
  );
}

export default function RealisationsPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 space-y-12">
      <div className="max-w-3xl space-y-3">
        <p className="text-xs font-semibold uppercase tracking-widest text-sky-700">
          Portfolio &amp; Études de cas
        </p>
        <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-950">
          Nos réalisations et démonstrations en direct
        </h1>
        <p className="text-base leading-relaxed text-slate-600">
          Parcourez les solutions développées par TECHUNIV. Chaque démonstration
          s&apos;anime automatiquement dès qu&apos;elle apparaît à l&apos;écran
          et reste entièrement interactive pour vous permettre de tester les
          scénarios en conditions réelles.
        </p>
      </div>

      <Suspense
        fallback={
          <div className="py-12 text-center text-sm text-slate-500">
            Chargement des réalisations...
          </div>
        }
      >
        <ProjectsList />
      </Suspense>

      <div className="rounded-3xl bg-slate-950 p-8 sm:p-10 text-white flex flex-col sm:flex-row sm:items-center sm:justify-between gap-6">
        <div className="space-y-2 max-w-xl">
          <h2 className="text-2xl font-bold">
            Un projet similaire ou une idée sur mesure ?
          </h2>
          <p className="text-sm text-slate-300">
            Présentez-nous vos enjeux via notre formulaire de qualification pour
            obtenir un premier retour d&apos;architecture sous 24 à 48 h.
          </p>
        </div>
        <Link
          href="/besoins-clients"
          className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-sky-500 px-6 py-3.5 text-sm font-semibold text-white hover:bg-sky-400 transition-colors"
        >
          Présenter mon besoin
          <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    </div>
  );
}
