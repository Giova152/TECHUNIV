"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";

const TESTIMONIALS = [
  {
    name: "Moussa Diallo",
    role: "Fondateur · KoraPay Services",
    location: "Abidjan / Dakar",
    quote:
      "TECHUNIV a conçu notre portail client avec intégration des paiements locaux et un tableau de bord temps réel. Nos équipes ont divisé par deux le temps de traitement des demandes.",
    metric: "+47 % de conversions",
  },
  {
    name: "Inès Benjelloun",
    role: "Directrice · Cabinet Horizon RH",
    location: "Casablanca / Paris",
    quote:
      "Approche très pragmatique : au lieu de nous vendre une usine à gaz, le fondateur a cadré nos vrais besoins, sécurisé nos données et formé nos chargés de recrutement en deux semaines.",
    metric: "Déploiement en 5 semaines",
  },
  {
    name: "Franck Kouassi",
    role: "Développeur Full-Stack (Reconversion)",
    location: "Format Hybride Week-end",
    quote:
      "Le format en ligne la semaine et présentiel le week-end m'a permis de garder mon emploi tout en construisant un vrai projet déployé sur Vercel. La maquette reçue par email était claire dès le départ.",
    metric: "Poste décroché en 3 mois",
  },
];

const FAQ_ITEMS = [
  {
    q: "Comment se déroule la prise en charge d'un projet client chez TECHUNIV ?",
    a: "Tout commence par le formulaire de besoins clients (2 minutes). Vous recevez immédiatement une référence dossier et une pré-qualification. Nous planifions ensuite un appel de cadrage gratuit de 30 minutes sous 24 à 48 h ouvrées pour définir le périmètre, les délais et le budget transparent.",
  },
  {
    q: "Comment fonctionne concrètement la formation hybride (semaine / week-ends) ?",
    a: "Du lundi au vendredi, vous avancez à votre rythme grâce aux modules en ligne, exercices guidés et mentorat asynchrone. Les week-ends et jours fériés sont dédiés aux ateliers pratiques intensifs en présentiel (revue de code, débogage en direct et projet réel).",
  },
  {
    q: "Quels moyens de paiement et modalités de facturation proposez-vous ?",
    a: "Selon votre localisation et votre structure, TECHUNIV accepte les virements bancaires, cartes professionnelles et solutions de paiement mobiles locales (Mobile Money / Wave / Orange Money selon le pays) avec facturation échelonnée par jalons validés.",
  },
  {
    q: "Les maquettes de formation envoyées par email sont-elles personnalisées ?",
    a: "Oui. À partir de votre domaine, de votre niveau (Débutant, Intermédiaire ou Avancé), de votre format et de vos perspectives professionnelles, notre moteur assemble une maquette principale et un atelier complémentaire adaptés, puis vous les transmet par email.",
  },
  {
    q: "Assurez-vous la maintenance et l'évolution après la mise en ligne ?",
    a: "Oui. Chaque solution livrée inclut une documentation technique complète, une période de garantie corrective et, si vous le souhaitez, un forfait de maintenance évolutive et de supervision sécurité.",
  },
];

const PROCESS_STEPS = [
  {
    step: "01",
    title: "Cadrage & Audit",
    desc: "Analyse de vos objectifs métiers, contraintes budgétaires et choix d'architecture sobres.",
  },
  {
    step: "02",
    title: "Prototype Rapide",
    desc: "Maquette interactive et validation des parcours utilisateurs avant le développement complet.",
  },
  {
    step: "03",
    title: "Ingénierie & Sécurité",
    desc: "Développement modulaire TypeScript/Next.js, tests automatisés et durcissement OWASP.",
  },
  {
    step: "04",
    title: "Livraison & Transmission",
    desc: "Mise en production sur Vercel/Cloud, formation de vos équipes et suivi mesurable.",
  },
];

export function TestimonialsAndFaq() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="space-y-20">
      {/* 4-Step Methodology */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-widest text-sky-700">
            Méthode d&apos;exécution
          </p>
          <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-slate-950">
            Un processus clair, sans jargon ni mauvaise surprise
          </h2>
        </div>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {PROCESS_STEPS.map((item) => (
            <div
              key={item.step}
              className="rounded-2xl border border-slate-200 bg-white p-6 shadow-2xs"
            >
              <span className="text-sm font-extrabold text-sky-700">
                {item.step}
              </span>
              <h3 className="mt-2.5 text-base font-bold text-slate-950">
                {item.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                {item.desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Realistic Testimonials */}
      <section className="border-y border-slate-200 bg-white py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-widest text-sky-700">
              Retours Clients &amp; Apprenants
            </p>
            <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-slate-950">
              Ils font confiance à TECHUNIV sur le terrain
            </h2>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {TESTIMONIALS.map((t) => (
              <article
                key={t.name}
                className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 shadow-2xs"
              >
                <div className="space-y-3">
                  <p className="text-xs font-semibold text-emerald-700">
                    {t.metric}
                  </p>
                  <p className="text-sm leading-relaxed text-slate-700">
                    « {t.quote} »
                  </p>
                </div>

                <div className="mt-6 border-t border-slate-100 pt-4">
                  <div className="text-sm font-bold text-slate-950">{t.name}</div>
                  <div className="text-xs text-slate-500">
                    {t.role} · {t.location}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto">
          <p className="text-xs font-semibold uppercase tracking-widest text-sky-700">
            Questions Fréquentes
          </p>
          <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-slate-950">
            Tout savoir avant de démarrer
          </h2>
        </div>

        <div className="mt-8 space-y-3">
          {FAQ_ITEMS.map((item, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={item.q}
                className="rounded-2xl border border-slate-200 bg-white overflow-hidden shadow-2xs"
              >
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left text-sm sm:text-base font-bold text-slate-950 hover:bg-slate-50 transition-colors"
                  aria-expanded={isOpen}
                >
                  <span>{item.q}</span>
                  <ChevronDown
                    className={`h-5 w-5 shrink-0 text-slate-500 transition-transform ${
                      isOpen ? "rotate-180 text-sky-600" : ""
                    }`}
                  />
                </button>
                {isOpen && (
                  <div className="border-t border-slate-100 px-5 py-4 text-sm leading-relaxed text-slate-600 bg-slate-50/50">
                    {item.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
