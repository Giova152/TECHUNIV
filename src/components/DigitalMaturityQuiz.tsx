"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowRight, RotateCcw, CheckCircle2 } from "lucide-react";

const QUESTIONS = [
  {
    id: "q1",
    question: "Comment sont gérés vos processus métiers clés aujourd'hui ?",
    options: [
      { label: "Tableurs manuels & emails dispersés", score: 10 },
      { label: "Quelques outils SaaS peu connectés", score: 18 },
      { label: "Plateforme intégrée & automatisée", score: 25 },
    ],
  },
  {
    id: "q2",
    question: "Quel est votre niveau de maturité en sécurité & performance web ?",
    options: [
      { label: "Aucun audit récent", score: 10 },
      { label: "Bonnes pratiques de base en place", score: 18 },
      { label: "Monitoring, CI/CD et contrôle sécurité régulier", score: 25 },
    ],
  },
  {
    id: "q3",
    question: "Votre équipe est-elle formée aux outils modernes (Cloud, IA, Dev) ?",
    options: [
      { label: "Besoin fort de montée en compétences", score: 10 },
      { label: "Profils hétérogènes selon les pôles", score: 18 },
      { label: "Équipe autonome et formée en continu", score: 25 },
    ],
  },
  {
    id: "q4",
    question: "Avez-vous déjà exploré des cas d'usage IA ou d'automatisation ?",
    options: [
      { label: "Pas encore, nous cherchons par où commencer", score: 10 },
      { label: "Expérimentations ponctuelles sans cadre", score: 18 },
      { label: "Cas d'usage cadrés et mesurés en production", score: 25 },
    ],
  },
];

export function DigitalMaturityQuiz() {
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const answeredCount = Object.keys(answers).length;
  const completed = answeredCount === QUESTIONS.length;
  const totalScore = Object.values(answers).reduce((a, b) => a + b, 0);

  const recommendation =
    totalScore < 55
      ? {
          tier: "Fondations Digitales",
          summary:
            "Fort potentiel de gain rapide : un cadrage architecture + automatisation ciblée et une formation socle débloqueront immédiatement votre productivité.",
          ctaHref: "/besoins-clients",
          ctaLabel: "Demander un cadrage projet",
        }
      : totalScore < 82
        ? {
            tier: "Accélération & Structuration",
            summary:
              "Vos bases sont saines. L'étape clé consiste à unifier vos flux, renforcer la sécurité applicative et former vos équipes en format hybride.",
            ctaHref: "/e-learning",
            ctaLabel: "Explorer les maquettes E-learning",
          }
        : {
            tier: "Innovation & R&D Avancée",
            summary:
              "Maturité élevée : vous êtes prêt pour des expérimentations R&D (IA souveraine, optimisation Edge, architectures haute résilience).",
            ctaHref: "/rd",
            ctaLabel: "Découvrir nos pistes R&D",
          };

  return (
    <div
      id="diagnostic"
      className="rounded-3xl border border-slate-200 bg-white p-6 sm:p-8 shadow-sm"
    >
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-100 pb-5">
        <div>
          <p className="text-xs font-semibold uppercase tracking-widest text-sky-700">
            Évaluation rapide
          </p>
          <h3 className="mt-1 text-xl font-bold text-slate-950">
            Diagnostic de maturité digitale (1 min)
          </h3>
        </div>
        {answeredCount > 0 && (
          <button
            type="button"
            onClick={() => setAnswers({})}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-semibold text-slate-600 hover:bg-slate-50"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            Recommencer
          </button>
        )}
      </div>

      <div className="mt-6 grid gap-5 md:grid-cols-2">
        {QUESTIONS.map((q, idx) => (
          <div
            key={q.id}
            className="rounded-2xl border border-slate-200/80 bg-slate-50/70 p-4 space-y-3"
          >
            <div className="text-sm font-bold text-slate-900">
              <span className="font-mono text-sky-600 mr-1.5">0{idx + 1}.</span>
              {q.question}
            </div>
            <div className="space-y-2">
              {q.options.map((opt) => {
                const selected = answers[q.id] === opt.score;
                return (
                  <button
                    key={opt.label}
                    type="button"
                    onClick={() =>
                      setAnswers((prev) => ({ ...prev, [q.id]: opt.score }))
                    }
                    className={`flex w-full items-center justify-between rounded-xl border px-3.5 py-2.5 text-left text-xs sm:text-sm transition-all ${
                      selected
                        ? "border-sky-500 bg-sky-50 font-semibold text-sky-950 shadow-xs"
                        : "border-slate-200 bg-white text-slate-700 hover:border-slate-300"
                    }`}
                  >
                    <span>{opt.label}</span>
                    {selected && (
                      <CheckCircle2 className="h-4 w-4 shrink-0 text-sky-600" />
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        ))}
      </div>

      {completed ? (
        <div className="mt-6 flex flex-col justify-between gap-5 rounded-2xl bg-slate-950 p-6 text-white sm:flex-row sm:items-center">
          <div className="space-y-1.5">
            <div className="inline-flex items-center gap-2 font-mono text-xs text-sky-400">
              SCORE DE MATURITÉ : {totalScore} / 100 · {recommendation.tier}
            </div>
            <p className="max-w-2xl text-sm leading-relaxed text-slate-300">
              {recommendation.summary}
            </p>
          </div>
          <Link
            href={recommendation.ctaHref}
            className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-sky-500 px-5 py-3 text-sm font-semibold text-white hover:bg-sky-400 transition-colors"
          >
            {recommendation.ctaLabel}
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      ) : (
        <div className="mt-5 flex items-center justify-between text-xs text-slate-500">
          <span>
            Répondez aux {QUESTIONS.length} questions pour obtenir votre score et
            une recommandation personnalisée.
          </span>
          <span className="font-mono font-semibold text-sky-700">
            {answeredCount}/{QUESTIONS.length}
          </span>
        </div>
      )}
    </div>
  );
}
