"use client";

import { useState } from "react";
import {
  GraduationCap,
  Mail,
  CheckCircle2,
  AlertCircle,
  Clock,
  Calendar,
  BookOpen,
  Printer,
  RotateCcw,
  Eye,
  Layers,
} from "lucide-react";
import {
  DOMAIN_CATALOG,
  FORMAT_LABELS,
  LEVEL_LABELS,
  PERSPECTIVE_LABELS,
  type CandidateLevel,
  type LearningFormat,
  type LearningPerspective,
  type TrainingDomain,
  type TrainingMaquette,
} from "@/lib/training-engine";

interface ElearningResponse {
  reference: string;
  maquettes: TrainingMaquette[];
  emailDelivery: {
    delivered: boolean;
    provider: "resend" | "smtp" | "preview";
    note: string;
  };
  emailPreview: {
    to: string;
    subject: string;
    html: string;
  };
}

const PERSPECTIVE_KEYS: LearningPerspective[] = [
  "acquisition_competences",
  "insertion_professionnelle",
  "reconversion_professionnelle",
  "activite_independante",
  "perfectionnement_professionnel",
];

const FORMAT_KEYS: LearningFormat[] = ["presentiel", "en_ligne", "hybride"];
const LEVEL_KEYS: CandidateLevel[] = ["debutant", "intermediaire", "avance"];
const DOMAIN_KEYS: TrainingDomain[] = [
  "fullstack",
  "ia_data",
  "cloud_devops",
  "cybersecurite",
  "transformation_digitale",
];

export function ElearningPlatform() {
  const [domain, setDomain] = useState<TrainingDomain>("fullstack");
  const [format, setFormat] = useState<LearningFormat>("hybride");
  const [level, setLevel] = useState<CandidateLevel>("intermediaire");
  const [perspectives, setPerspectives] = useState<LearningPerspective[]>([
    "acquisition_competences",
  ]);
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [availabilityNotes, setAvailabilityNotes] = useState("");
  const [website, setWebsite] = useState(""); // honeypot

  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<ElearningResponse | null>(null);
  const [activeResultTab, setActiveResultTab] = useState<"maquettes" | "email">(
    "maquettes"
  );

  function togglePerspective(key: LearningPerspective) {
    setPerspectives((prev) =>
      prev.includes(key) ? prev.filter((item) => item !== key) : [...prev, key]
    );
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);

    if (perspectives.length === 0) {
      setError("Veuillez sélectionner au moins une perspective après la formation.");
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch("/api/elearning", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fullName,
          email,
          phone: phone || undefined,
          domain,
          format,
          level,
          perspectives,
          availabilityNotes: availabilityNotes || undefined,
          website,
        }),
      });

      const data = (await res.json()) as ElearningResponse & { error?: string };
      if (!res.ok) {
        setError(data.error || "Erreur lors de la génération de vos maquettes.");
        return;
      }

      setResult(data);
      setActiveResultTab("maquettes");
    } catch {
      setError("Erreur réseau. Merci de réessayer.");
    } finally {
      setSubmitting(false);
    }
  }

  if (result) {
    return (
      <div className="space-y-6">
        <div className="rounded-3xl border border-emerald-200 bg-white p-6 sm:p-8 shadow-sm">
          <div className="flex flex-wrap items-start justify-between gap-4 border-b border-slate-100 pb-5">
            <div className="flex items-start gap-3">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-emerald-100 text-emerald-700">
                <CheckCircle2 className="h-6 w-6" />
              </span>
              <div>
                <span className="font-mono text-xs font-bold uppercase tracking-wider text-emerald-700">
                  Dossier formation {result.reference}
                </span>
                <h2 className="mt-1 text-2xl font-bold text-slate-950">
                  Vos maquettes de formation personnalisées sont prêtes !
                </h2>
                <p className="mt-1.5 text-sm text-slate-600">
                  {result.emailDelivery.note}
                </p>
              </div>
            </div>

            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => window.print()}
                className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50"
              >
                <Printer className="h-4 w-4" />
                Imprimer / PDF
              </button>
              <button
                type="button"
                onClick={() => setResult(null)}
                className="inline-flex items-center gap-1.5 rounded-xl bg-slate-900 px-3.5 py-2 text-xs font-semibold text-white hover:bg-sky-700"
              >
                <RotateCcw className="h-4 w-4" />
                Modifier mes critères
              </button>
            </div>
          </div>

          {/* Tabs: Maquettes vs Email preview */}
          <div className="mt-5 flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => setActiveResultTab("maquettes")}
              className={`inline-flex items-center gap-2 rounded-xl px-4 py-2 text-sm font-semibold transition-colors ${
                activeResultTab === "maquettes"
                  ? "bg-slate-900 text-white"
                  : "bg-slate-100 text-slate-700 hover:bg-slate-200"
              }`}
            >
              <Layers className="h-4 w-4" />
              Maquettes recommandées ({result.maquettes.length})
            </button>
            <button
              type="button"
              onClick={() => setActiveResultTab("email")}
              className={`inline-flex items-center gap-2 rounded-xl px-4 py-2 text-sm font-semibold transition-colors ${
                activeResultTab === "email"
                  ? "bg-sky-600 text-white"
                  : "bg-slate-100 text-slate-700 hover:bg-slate-200"
              }`}
            >
              <Eye className="h-4 w-4" />
              Aperçu de l&apos;email envoyé à {result.emailPreview.to}
            </button>
          </div>

          {activeResultTab === "maquettes" ? (
            <div className="mt-6 space-y-6">
              {result.maquettes.map((maquette) => (
                <div
                  key={maquette.code}
                  className="rounded-2xl border border-slate-200 bg-slate-50/70 p-5 sm:p-6 space-y-5"
                >
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div>
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-sky-100 px-3 py-1 font-mono text-xs font-bold text-sky-800">
                        <GraduationCap className="h-3.5 w-3.5" />
                        {maquette.recommendedTag} · {maquette.code}
                      </span>
                      <h3 className="mt-2.5 text-xl font-bold text-slate-950">
                        {maquette.title}
                      </h3>
                      <p className="mt-1 text-sm text-slate-600">
                        {maquette.subtitle}
                      </p>
                    </div>
                    <div className="flex gap-3 text-xs font-mono">
                      <div className="rounded-xl bg-white border border-slate-200 px-3 py-2 text-center">
                        <div className="font-bold text-slate-950 text-base">
                          {maquette.totalHours} h
                        </div>
                        <div className="text-slate-500">Volume</div>
                      </div>
                      <div className="rounded-xl bg-white border border-slate-200 px-3 py-2 text-center">
                        <div className="font-bold text-slate-950 text-base">
                          {maquette.durationWeeks} sem.
                        </div>
                        <div className="text-slate-500">Durée</div>
                      </div>
                    </div>
                  </div>

                  <div className="grid gap-3 md:grid-cols-2 text-xs">
                    <div className="rounded-xl bg-white p-3.5 border border-slate-200/80">
                      <div className="font-bold text-slate-900 flex items-center gap-1.5">
                        <Calendar className="h-3.5 w-3.5 text-sky-600" />
                        Organisation du format choisi
                      </div>
                      <p className="mt-1 text-slate-600 leading-relaxed">
                        {maquette.scheduleSummary}
                      </p>
                    </div>
                    <div className="rounded-xl bg-white p-3.5 border border-slate-200/80">
                      <div className="font-bold text-slate-900 flex items-center gap-1.5">
                        <BookOpen className="h-3.5 w-3.5 text-sky-600" />
                        Prérequis &amp; Évaluation
                      </div>
                      <p className="mt-1 text-slate-600 leading-relaxed">
                        {maquette.prerequisites}
                      </p>
                    </div>
                  </div>

                  <div className="overflow-x-auto rounded-xl border border-slate-200 bg-white">
                    <table className="w-full text-left text-xs sm:text-sm">
                      <thead className="bg-slate-50 text-xs uppercase text-slate-500 border-b border-slate-200">
                        <tr>
                          <th className="px-4 py-3">Module</th>
                          <th className="px-4 py-3">Heures</th>
                          <th className="px-4 py-3">Livrable concret</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100">
                        {maquette.modules.map((mod) => (
                          <tr key={mod.code}>
                            <td className="px-4 py-3 font-medium text-slate-900">
                              <span className="font-mono text-xs text-sky-700 mr-2">
                                {mod.code}
                              </span>
                              {mod.title}
                            </td>
                            <td className="px-4 py-3 font-mono text-xs text-slate-600 whitespace-nowrap">
                              {mod.hours} h
                            </td>
                            <td className="px-4 py-3 text-slate-600">
                              {mod.deliverable}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>

                  <div className="rounded-xl bg-sky-50/80 p-4 border border-sky-200/70">
                    <div className="text-xs font-bold text-sky-950">
                      Accompagnement adapté à vos perspectives :
                    </div>
                    <ul className="mt-2 space-y-1.5 text-xs text-sky-900 list-disc pl-5">
                      {maquette.careerSupport.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="mt-6 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl bg-slate-100 px-4 py-2.5 text-xs text-slate-700">
                <div>
                  <strong>Objet :</strong> {result.emailPreview.subject}
                </div>
                <div>
                  <strong>Destinataire :</strong> {result.emailPreview.to}
                </div>
              </div>
              <iframe
                title="Aperçu de l'email des maquettes de formation"
                srcDoc={result.emailPreview.html}
                sandbox=""
                className="h-[420px] sm:h-[580px] w-full rounded-2xl border border-slate-200 bg-white"
              />
            </div>
          )}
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
        {/* 1. Domaine */}
        <div className="space-y-4">
          <div>
            <span className="font-mono text-xs font-bold text-sky-600">
              01 · DOMAINE DE FORMATION
            </span>
            <h2 className="mt-1 text-xl font-bold text-slate-950">
              Quelle thématique souhaitez-vous maîtriser ?
            </h2>
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            {DOMAIN_KEYS.map((key) => {
              const selected = domain === key;
              return (
                <button
                  key={key}
                  type="button"
                  onClick={() => setDomain(key)}
                  className={`rounded-2xl border p-4 text-left transition-all ${
                    selected
                      ? "border-sky-600 bg-sky-50/70 ring-1 ring-sky-600"
                      : "border-slate-200 bg-white hover:border-slate-300"
                  }`}
                >
                  <div className="text-sm font-bold text-slate-950">
                    {DOMAIN_CATALOG[key].label}
                  </div>
                  <div className="mt-1 text-xs text-slate-600">
                    {DOMAIN_CATALOG[key].subtitle}
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* 2. Format d'apprentissage */}
        <div className="space-y-4 border-t border-slate-100 pt-7">
          <div>
            <span className="font-mono text-xs font-bold text-sky-600">
              02 · FORMAT D&apos;APPRENTISSAGE SOUHAITÉ
            </span>
            <h2 className="mt-1 text-xl font-bold text-slate-950">
              Choisissez le rythme adapté à votre emploi du temps
            </h2>
          </div>

          <div className="grid gap-3">
            {FORMAT_KEYS.map((key) => {
              const info = FORMAT_LABELS[key];
              const selected = format === key;
              return (
                <button
                  key={key}
                  type="button"
                  onClick={() => setFormat(key)}
                  className={`flex flex-col rounded-2xl border p-4 text-left transition-all ${
                    selected
                      ? "border-sky-600 bg-sky-50/70 ring-1 ring-sky-600"
                      : "border-slate-200 bg-white hover:border-slate-300"
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-sm font-bold text-slate-950">
                      {info.label}
                    </span>
                    {key === "hybride" && (
                      <span className="rounded-full bg-emerald-100 px-2.5 py-0.5 text-[11px] font-bold text-emerald-800">
                        Plébiscité
                      </span>
                    )}
                  </div>
                  <p className="mt-1 text-xs leading-relaxed text-slate-600">
                    {info.schedule}
                  </p>
                </button>
              );
            })}
          </div>
        </div>

        {/* 3. Niveau de base */}
        <div className="space-y-4 border-t border-slate-100 pt-7">
          <div>
            <span className="font-mono text-xs font-bold text-sky-600">
              03 · NIVEAU DE BASE DU CANDIDAT
            </span>
            <h2 className="mt-1 text-xl font-bold text-slate-950">
              Quel est votre niveau actuel dans ce domaine ?
            </h2>
          </div>

          <div className="grid gap-3 sm:grid-cols-3">
            {LEVEL_KEYS.map((key) => {
              const info = LEVEL_LABELS[key];
              const selected = level === key;
              return (
                <button
                  key={key}
                  type="button"
                  onClick={() => setLevel(key)}
                  className={`rounded-2xl border p-4 text-left transition-all ${
                    selected
                      ? "border-slate-900 bg-slate-900 text-white"
                      : "border-slate-200 bg-slate-50 text-slate-900 hover:bg-slate-100"
                  }`}
                >
                  <div className="text-sm font-bold">{info.label}</div>
                  <p
                    className={`mt-1.5 text-xs leading-relaxed ${
                      selected ? "text-slate-300" : "text-slate-600"
                    }`}
                  >
                    {info.prerequisites}
                  </p>
                </button>
              );
            })}
          </div>
        </div>

        {/* 4. Perspectives après la formation */}
        <div className="space-y-4 border-t border-slate-100 pt-7">
          <div>
            <span className="font-mono text-xs font-bold text-sky-600">
              04 · PERSPECTIVES APRÈS LA FORMATION
            </span>
            <h2 className="mt-1 text-xl font-bold text-slate-950">
              Quels sont vos objectifs professionnels ? (1 ou plusieurs choix)
            </h2>
          </div>

          <div className="grid gap-2.5 sm:grid-cols-2">
            {PERSPECTIVE_KEYS.map((key) => {
              const active = perspectives.includes(key);
              return (
                <button
                  key={key}
                  type="button"
                  onClick={() => togglePerspective(key)}
                  className={`flex items-center justify-between gap-2 rounded-xl border px-4 py-3 text-left text-xs sm:text-sm font-semibold transition-all ${
                    active
                      ? "border-sky-600 bg-sky-50 text-sky-950"
                      : "border-slate-200 bg-white text-slate-700 hover:bg-slate-50"
                  }`}
                >
                  <span>{PERSPECTIVE_LABELS[key].label}</span>
                  <CheckCircle2
                    className={`h-4 w-4 shrink-0 ${
                      active ? "text-sky-600" : "text-slate-300"
                    }`}
                  />
                </button>
              );
            })}
          </div>
        </div>

        {/* 5. Coordonnées pour envoi du mail */}
        <div className="space-y-4 border-t border-slate-100 pt-7">
          <div>
            <span className="font-mono text-xs font-bold text-sky-600">
              05 · RÉCEPTION DE VOS MAQUETTES PAR EMAIL
            </span>
            <h2 className="mt-1 text-xl font-bold text-slate-950">
              Où devons-nous envoyer vos maquettes adaptées ?
            </h2>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="el-name" className="block text-xs font-semibold text-slate-700">
                Nom complet *
              </label>
              <input
                id="el-name"
                type="text"
                required
                minLength={2}
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                placeholder="Ex. Nadia Benkacem"
                className="mt-1.5 w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-900 focus:border-sky-500 focus:bg-white focus:outline-none"
              />
            </div>

            <div>
              <label htmlFor="el-email" className="block text-xs font-semibold text-slate-700">
                Adresse email *
              </label>
              <input
                id="el-email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="nadia@exemple.fr"
                className="mt-1.5 w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-900 focus:border-sky-500 focus:bg-white focus:outline-none"
              />
            </div>

            <div>
              <label htmlFor="el-phone" className="block text-xs font-semibold text-slate-700">
                Téléphone (optionnel)
              </label>
              <input
                id="el-phone"
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="+33 6 00 00 00 00"
                className="mt-1.5 w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-900 focus:border-sky-500 focus:bg-white focus:outline-none"
              />
            </div>

            <div>
              <label htmlFor="el-notes" className="block text-xs font-semibold text-slate-700">
                Contraintes ou précisions (optionnel)
              </label>
              <input
                id="el-notes"
                type="text"
                maxLength={600}
                value={availabilityNotes}
                onChange={(e) => setAvailabilityNotes(e.target.value)}
                placeholder="Ex. Disponible dès le mois prochain"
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
            className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-sky-600 px-6 py-3.5 text-sm font-semibold text-white shadow-sm hover:bg-sky-700 disabled:opacity-60 transition-colors"
          >
            <Mail className="h-4 w-4" />
            {submitting
              ? "Génération et envoi de vos maquettes..."
              : "Recevoir mes maquettes de formation par email"}
          </button>
        </div>
      </div>

      {/* Live summary sidebar */}
      <aside className="lg:col-span-4 min-w-0 space-y-5 lg:sticky lg:top-24">
        <div className="rounded-3xl bg-slate-950 p-6 text-white space-y-4">
          <div className="flex items-center gap-2 font-mono text-xs text-sky-400">
            <GraduationCap className="h-4 w-4" />
            RÉCAPITULATIF EN DIRECT
          </div>
          <div className="space-y-3 text-sm">
            <div>
              <div className="text-xs text-slate-400">Domaine</div>
              <div className="font-semibold text-white">
                {DOMAIN_CATALOG[domain].label}
              </div>
            </div>
            <div>
              <div className="text-xs text-slate-400">Format choisi</div>
              <div className="font-semibold text-sky-300">
                {FORMAT_LABELS[format].shortLabel}
              </div>
            </div>
            <div>
              <div className="text-xs text-slate-400">Niveau</div>
              <div className="font-semibold text-white">
                {LEVEL_LABELS[level].label}
              </div>
            </div>
            <div>
              <div className="text-xs text-slate-400">
                Perspectives ({perspectives.length})
              </div>
              <ul className="mt-1 space-y-1 text-xs text-slate-300">
                {perspectives.map((p) => (
                  <li key={p}>• {PERSPECTIVE_LABELS[p].label}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5 space-y-2.5 text-xs text-slate-600">
          <div className="flex items-center gap-2 font-semibold text-slate-900">
            <Clock className="h-4 w-4 text-sky-600" />
            Maquettes générées instantanément
          </div>
          <p className="leading-relaxed">
            Vous recevez par email (et en aperçu immédiat à l&apos;écran) une maquette
            principale + un atelier complémentaire calibrés selon votre niveau,
            votre format et vos objectifs professionnels.
          </p>
        </div>
      </aside>
    </form>
  );
}
