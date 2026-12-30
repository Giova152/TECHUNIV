import type { Metadata } from "next";
import { ClientNeedsForm } from "@/components/ClientNeedsForm";

export const metadata: Metadata = {
  title: "Formulaire de Besoins Clients",
  description:
    "Présentez votre projet informatique ou de transformation digitale à TECHUNIV pour une qualification rapide et un retour sous 24 à 48 h.",
};

export default function BesoinsClientsPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 space-y-10">
      <div className="max-w-3xl space-y-3">
        <p className="text-xs font-semibold uppercase tracking-widest text-sky-700">
          Qualification de projet client
        </p>
        <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-950">
          Présentez vos besoins à TECHUNIV
        </h1>
        <p className="text-base leading-relaxed text-slate-600">
          Ce formulaire structuré nous permet de comprendre précisément vos
          enjeux, vos priorités et votre calendrier afin de préparer un échange
          de cadrage pertinent et sans perte de temps.
        </p>
      </div>

      <ClientNeedsForm />
    </div>
  );
}
