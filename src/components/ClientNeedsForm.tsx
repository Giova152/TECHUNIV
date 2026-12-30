"use client";

import { useState } from "react";
import {
  Send,
  CheckCircle2,
  AlertCircle,
  Printer,
  RotateCcw,
  Clock,
  ShieldCheck,
} from "lucide-react";

const SERVICE_OPTIONS = [
  {
    id: "application_web",
    title: "Application Web / SaaS sur mesure",
    desc: "Plateforme métier, portail client, tableau de bord ou MVP.",
  },
  {
    id: "transformation_digitale",
    title: "Transformation digitale & refonte SI",
    desc: "Modernisation d'outils existants, intégrations API & flux métiers.",
  },
  {
    id: "ia_automatisation",
    title: "IA appliquée & automatisation",
    desc: "Assistants documentaires souverains, qualification ou pipelines IA.",
  },
  {
    id: "audit_securite",
    title: "Audit performance & sécurité",
    desc: "Revue d'architecture, durcissement OWASP et optimisation Core Web Vitals.",
  },
  {
    id: "rd_prototype",
    title: "Prototype & collaboration R&D",
    desc: "Preuve de concept technique sur un sujet innovant.",
  },
  {
    id: "accompagnement_sur_mesure",
    title: "Conseil & accompagnement technique",
    desc: "Cadrage, choix technologiques, mentorat ou renfort senior.",
  },
] as const;

const PRIORITY_OPTIONS = [
  "Lancer un nouveau produit rapidement",
  "Automatiser des tâches manuelles",
  "Améliorer la sécurité & conformité",
  "Optimiser les performances & l'UX",
  "Former ou rendre autonome l'équipe",
  "Explorer une innovation R&D / IA",
];

interface ClientSubmissionResult {
  reference: string;
  qualification: {
    complexity: string;
    responseSla: string;
    recommendedFirstStep: string;
  };
  summary: {
    serviceLabel: string;
    budgetLabel: string;
    timelineLabel: string;
    priorities: string[];
  };
  emailDelivery: {
    delivered: boolean;
    provider: string;
    note: string;
  };
}

export function ClientNeedsForm() {
  const [serviceType, setServiceType] = useState<string>("application_web");
  const [budgetRange, setBudgetRange] = useState<string>("5k_15k");
  const [timeline, setTimeline] = useState<string>("court_1_3m");
  const [priorities, setPriorities] = useState<string[]>([
    "Lancer un nouveau produit rapidement",
  ]);
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [company, setCompany] = useState("");
  const [phone, setPhone] = useState("");
  const [description, setDescription] = useState("");
  const [website, setWebsite] = useState(""); // honeypot

  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<ClientSubmissionResult | null>(null);

  function togglePriority(label: string) {
    setPriorities((prev) =>
      prev.includes(label)
        ? prev.filter((item) => item !== label)
        : prev.length < 6
          ? [...prev, label]
          : prev
    );
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    if (priorities.length === 0) {
      setError("Veuillez sélectionner au moins un objectif prioritaire.");
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch("/api/client-needs", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fullName,
          email,
          company: company || undefined,
          phone: phone || undefined,
          serviceType,
          budgetRange,
          timeline,
          priorities,
          description,
          website,
        }),
      });

      const data = (await res.json()) as ClientSubmissionResult & {
        error?: string;
      };
      if (!res.ok) {
        setError(data.error || "Erreur lors de l'envoi du formulaire.");
        return;
      }
      setResult(data);
    } catch {
      setError("Erreur réseau. Merci de vérifier votre connexion et réessayer.");
    } finally {
      setSubmitting(false);
    }
  }

  if (result) {
    return (
      <div className="rounded-3xl border border-emerald-200 bg-white p-6 sm:p-10 shadow-sm space-y-6">
        <div className="flex flex-wrap items-start justify-between gap-4 border-b border-slate-100 pb-6">
          <div className="flex items-start gap-3">
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-emerald-100 text-emerald-700">
              <CheckCircle2 className="h-6 w-6" />
            </span>
            <div>
              <span className="font-mono text-xs font-bold uppercase tracking-wider text-emerald-700">
                Demande qualifiée · Réf. {result.reference}
              </span>
              <h2 className="mt-1 text-2xl font-bold text-slate-950">
                Merci {fullName}, votre besoin est bien enregistré !
              </h2>
              <p className="mt-1 text-sm text-slate-600">
                {result.emailDelivery.note}
              </p>
            </div>
          </div>

          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50"
            >
              <Printer className="h-4 w-4" />
              Imprimer la synthèse
            </button>
            <button
              type="button"
              onClick={() => {
                setResult(null);
                setDescription("");
              }}
              className="inline-flex items-center gap-1.5 rounded-xl bg-slate-900 px-3.5 py-2 text-xs font-semibold text-white hover:bg-sky-700"
            >
              <RotateCcw className="h-4 w-4" />
              Nouvelle demande
            </button>
          </div>
        </div>

        <div className="grid gap-4 md:grid-cols-3">
          <div className="rounded-2xl bg-slate-50 p-4 border border-slate-200/80">
            <div className="text-xs font-semibold text-slate-500">Type de projet</div>
            <div className="mt-1 text-sm font-bold text-slate-950">
              {result.summary.serviceLabel}
            </div>
          </div>
          <div className="rounded-2xl bg-slate-50 p-4 border border-slate-200/80">
            <div className="text-xs font-semibold text-slate-500">Enveloppe &amp; Horizon</div>
            <div className="mt-1 text-sm font-bold text-slate-950">
              {result.summary.budgetLabel} · {result.summary.timelineLabel}
            </div>
          </div>
          <div className="rounded-2xl bg-sky-50 p-4 border border-sky-200/80">
            <div className="text-xs font-semibold text-sky-700">Délai de retour TECHUNIV</div>
            <div className="mt-1 text-sm font-bold text-sky-950">
              {result.qualification.responseSla}
            </div>
          </div>
        </div>

        <div className="rounded-2xl bg-slate-950 p-5 text-white space-y-2">
          <div className="inline-flex items-center gap-2 font-mono text-xs text-sky-400">
            <CheckCircle2 className="h-4 w-4" />
            PRE-QUALIFICATION AUTOMATIQUE : {result.qualification.complexity}
          </div>
          <p className="text-sm text-slate-300 leading-relaxed">
            {result.qualification.recommendedFirstStep}
          </p>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="grid gap-8 lg:grid-cols-12 items-start"
    >
      <div className="lg:col-span-8 min-w-0 space-y-8 rounded-3xl border border-slate-200 bg-white p-5 sm:p-8 shadow-sm">
        {/* Step 1: Service type */}
        <div className="space-y-4">
          <div>
            <span className="font-mono text-xs font-bold text-sky-600">01 · NATURE DU BESOIN</span>
            <h2 className="mt-1 text-xl font-bold text-slate-950">
              Quel type d&apos;accompagnement recherchez-vous ?
            </h2>
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            {SERVICE_OPTIONS.map((opt) => {
              const selected = serviceType === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setServiceType(opt.id)}
                  className={`rounded-2xl border p-4 text-left transition-all ${
                    selected
                      ? "border-sky-600 bg-sky-50/70 ring-1 ring-sky-600"
                      : "border-slate-200 bg-white hover:border-slate-300"
                  }`}
                >
                  <div className="text-sm font-bold text-slate-950">{opt.title}</div>
                  <div className="mt-1 text-xs text-slate-600">{opt.desc}</div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Step 2: Priorities, Budget, Timeline */}
        <div className="space-y-5 border-t border-slate-100 pt-7">
          <div>
            <span className="font-mono text-xs font-bold text-sky-600">02 · CADRAGE &amp; PRIORITÉS</span>
            <h2 className="mt-1 text-xl font-bold text-slate-950">
              Objectifs, budget estimé et horizon souhaité
            </h2>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-2">
              Vos priorités clés (plusieurs choix possibles) *
            </label>
            <div className="flex flex-wrap gap-2">
              {PRIORITY_OPTIONS.map((prio) => {
                const active = priorities.includes(prio);
                return (
                  <button
                    key={prio}
                    type="button"
                    onClick={() => togglePriority(prio)}
                    className={`rounded-xl border px-3.5 py-2 text-xs font-semibold transition-colors ${
                      active
                        ? "border-slate-900 bg-slate-900 text-white"
                        : "border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100"
                    }`}
                  >
                    {prio}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label
                htmlFor="budgetRange"
                className="block text-xs font-semibold text-slate-700"
              >
                Enveloppe budgétaire indicative
              </label>
              <select
                id="budgetRange"
                value={budgetRange}
                onChange={(e) => setBudgetRange(e.target.value)}
                className="mt-1.5 w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-900 focus:border-sky-500 focus:bg-white focus:outline-none"
              >
                <option value="moins_5k">Moins de 5 000 €</option>
                <option value="5k_15k">5 000 € – 15 000 €</option>
                <option value="15k_35k">15 000 € – 35 000 €</option>
                <option value="plus_35k">Plus de 35 000 €</option>
                <option value="a_definir">À estimer ensemble</option>
              </select>
            </div>

            <div>
              <label
                htmlFor="timeline"
                className="block text-xs font-semibold text-slate-700"
              >
                Délai souhaité
              </label>
              <select
                id="timeline"
                value={timeline}
                onChange={(e) => setTimeline(e.target.value)}
                className="mt-1.5 w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-900 focus:border-sky-500 focus:bg-white focus:outline-none"
              >
                <option value="urgent_1m">Urgent (moins d&apos;1 mois)</option>
                <option value="court_1_3m">Court terme (1 à 3 mois)</option>
                <option value="moyen_3_6m">Moyen terme (3 à 6 mois)</option>
                <option value="flexible">Calendrier flexible</option>
              </select>
            </div>
          </div>

          <div>
            <label
              htmlFor="project-desc"
              className="block text-xs font-semibold text-slate-700"
            >
              Décrivez votre contexte, vos enjeux et fonctionnalités attendues *
            </label>
            <textarea
              id="project-desc"
              required
              minLength={20}
              maxLength={3000}
              rows={5}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Ex. Nous souhaitons digitaliser la gestion de nos commandes clients avec un portail sécurisé, des notifications automatiques et un tableau de bord dirigeant..."
              className="mt-1.5 w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-900 focus:border-sky-500 focus:bg-white focus:outline-none"
            />
          </div>
        </div>

        {/* Step 3: Contact */}
        <div className="space-y-4 border-t border-slate-100 pt-7">
          <div>
            <span className="font-mono text-xs font-bold text-sky-600">03 · VOS COORDONNÉES</span>
            <h2 className="mt-1 text-xl font-bold text-slate-950">
              Pour recevoir votre synthèse et planifier un échange
            </h2>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="client-name" className="block text-xs font-semibold text-slate-700">
                Nom complet *
              </label>
              <input
                id="client-name"
                type="text"
                required
                minLength={2}
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                placeholder="Ex. Claire Moreau"
                className="mt-1.5 w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-900 focus:border-sky-500 focus:bg-white focus:outline-none"
              />
            </div>

            <div>
              <label htmlFor="client-email" className="block text-xs font-semibold text-slate-700">
                Email professionnel *
              </label>
              <input
                id="client-email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="claire@entreprise.fr"
                className="mt-1.5 w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-900 focus:border-sky-500 focus:bg-white focus:outline-none"
              />
            </div>

            <div>
              <label htmlFor="client-company" className="block text-xs font-semibold text-slate-700">
                Entreprise / Organisation (optionnel)
              </label>
              <input
                id="client-company"
                type="text"
                value={company}
                onChange={(e) => setCompany(e.target.value)}
                placeholder="Nom de votre structure"
                className="mt-1.5 w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-900 focus:border-sky-500 focus:bg-white focus:outline-none"
              />
            </div>

            <div>
              <label htmlFor="client-phone" className="block text-xs font-semibold text-slate-700">
                Téléphone (optionnel)
              </label>
              <input
                id="client-phone"
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="+33 6 00 00 00 00"
                className="mt-1.5 w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-900 focus:border-sky-500 focus:bg-white focus:outline-none"
              />
            </div>
          </div>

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

          {error && (
            <div className="flex items-center gap-2 rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-800">
              <AlertCircle className="h-4 w-4 shrink-0" />
              {error}
            </div>
          )}

          <button
            type="submit"
            disabled={submitting}
            className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-slate-900 px-6 py-3.5 text-sm font-semibold text-white shadow-sm hover:bg-sky-700 disabled:opacity-60 transition-colors"
          >
            <Send className="h-4 w-4" />
            {submitting
              ? "Qualification et envoi en cours..."
              : "Envoyer mon expression de besoin"}
          </button>
        </div>
      </div>

      {/* Right sidebar */}
      <aside className="lg:col-span-4 min-w-0 space-y-5 lg:sticky lg:top-24">
        <div className="rounded-3xl bg-slate-950 p-6 text-white space-y-4">
          <span className="font-mono text-xs text-sky-400">PROCESSUS TECHUNIV</span>
          <h3 className="text-lg font-bold">Comment se déroule la suite ?</h3>
          <ol className="space-y-3.5 text-sm text-slate-300">
            <li className="flex gap-3">
              <span className="font-mono text-xs font-bold text-sky-400">01</span>
              <span>Analyse immédiate de votre besoin et génération d&apos;une référence dossier.</span>
            </li>
            <li className="flex gap-3">
              <span className="font-mono text-xs font-bold text-sky-400">02</span>
              <span>Échange de cadrage gratuit (30 min) pour valider les enjeux fonctionnels et techniques.</span>
            </li>
            <li className="flex gap-3">
              <span className="font-mono text-xs font-bold text-sky-400">03</span>
              <span>Proposition claire : architecture, jalons de livraison et chiffrage transparent.</span>
            </li>
          </ol>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5 space-y-3 text-xs text-slate-600">
          <div className="flex items-center gap-2 font-semibold text-slate-900">
            <Clock className="h-4 w-4 text-sky-600" />
            Réponse garantie sous 24 à 48 h ouvrées
          </div>
          <div className="flex items-center gap-2 font-semibold text-slate-900">
            <ShieldCheck className="h-4 w-4 text-emerald-600" />
            Confidentialité stricte de vos informations projet
          </div>
        </div>
      </aside>
    </form>
  );
}
