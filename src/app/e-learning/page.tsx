import type { Metadata } from "next";
import { ElearningPlatform } from "@/components/ElearningPlatform";

export const metadata: Metadata = {
  title: "E-learning & Maquettes de Formation",
  description:
    "Exprimez vos souhaits de formation (Présentiel, En ligne ou Hybride semaine/week-end) selon votre niveau et vos perspectives pour recevoir vos maquettes adaptées par email.",
};

export default function ElearningPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 space-y-12">
      <div className="max-w-3xl space-y-3">
        <p className="text-xs font-semibold uppercase tracking-widest text-sky-700">
          Apprentissage en ligne &amp; hybride
        </p>
        <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-950">
          Configurez votre souhait de formation &amp; recevez vos maquettes
        </h1>
        <p className="text-base leading-relaxed text-slate-600">
          Que vous débutiez, visiez une reconversion ou souhaitiez vous
          perfectionner, TECHUNIV adapte le programme et l&apos;organisation à
          votre profil. Complétez le formulaire ci-dessous pour recevoir par
          email les maquettes de formation correspondant exactement à vos besoins.
        </p>
      </div>

      {/* 3 formats highlights */}
      <div className="grid gap-4 md:grid-cols-3">
        {[
          {
            num: "01",
            title: "Présentiel",
            desc: "Immersion directe en salle / laboratoire technique avec accompagnement rapproché sur projets pratiques.",
          },
          {
            num: "02",
            title: "En ligne",
            desc: "100 % flexible : classes virtuelles, ressources interactives et mentorat individuel à distance.",
          },
          {
            num: "03",
            title: "Hybride (Semaine + Week-ends)",
            desc: "Apprentissage en ligne pendant la semaine et ateliers présentiels intensifs les week-ends ou jours fériés.",
          },
        ].map((card) => (
          <div
            key={card.title}
            className="rounded-2xl border border-slate-200 bg-white p-5 shadow-2xs"
          >
            <span className="text-xs font-bold text-sky-700">{card.num}</span>
            <h2 className="mt-2 text-base font-bold text-slate-950">
              {card.title}
            </h2>
            <p className="mt-1.5 text-xs sm:text-sm leading-relaxed text-slate-600">
              {card.desc}
            </p>
          </div>
        ))}
      </div>

      <ElearningPlatform />
    </div>
  );
}
