"use client";

import { useEffect, useRef, useState } from "react";
import {
  Play,
  Pause,
  RotateCcw,
  ShieldAlert,
  ShieldCheck,
  Thermometer,
  CheckCircle2,
  BookOpen,
  Calendar,
  TrendingUp,
  Lock,
} from "lucide-react";
import type { DemoKind, ProjectItem } from "@/data/projects";

const DEMO_URLS: Record<DemoKind, string> = {
  finpulse: "app.finpulse.fr/tresorerie",
  eduflow: "lms.eduflow.fr/parcours-hybride",
  secumesh: "console.secumesh.io/supervision",
  agrotrace: "track.agrotrace.io/telemetrie",
};

function FinPulseDemo({ tick }: { tick: number }) {
  const [manualOverride, setManualOverride] = useState<{
    atTick: number;
    value: "prudent" | "croissance" | "ambitieux";
  } | null>(null);
  const scenarios = {
    prudent: {
      mrr: "42 800 €",
      delta: "+6,2 %",
      margin: "34 %",
      cash: "+118 k€",
      bars: [42, 48, 46, 54, 58, 63],
    },
    croissance: {
      mrr: "64 200 €",
      delta: "+14,8 %",
      margin: "41 %",
      cash: "+214 k€",
      bars: [48, 56, 62, 70, 79, 88],
    },
    ambitieux: {
      mrr: "89 500 €",
      delta: "+22,4 %",
      margin: "46 %",
      cash: "+340 k€",
      bars: [52, 65, 74, 84, 92, 98],
    },
  };
  const keys: ("prudent" | "croissance" | "ambitieux")[] = [
    "prudent",
    "croissance",
    "ambitieux",
  ];
  const scenario =
    manualOverride && manualOverride.atTick === tick
      ? manualOverride.value
      : keys[tick % keys.length];

  const data = scenarios[scenario];

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2 text-xs font-semibold text-slate-200">
          <span className="flex h-6 w-6 items-center justify-center rounded-md bg-sky-500/15 text-sky-400">
            <TrendingUp className="h-3.5 w-3.5" />
          </span>
          Prévisions de trésorerie
        </div>
        <div className="flex gap-1 rounded-lg bg-slate-800/90 p-1 text-[11px] border border-slate-700/60">
          {(["prudent", "croissance", "ambitieux"] as const).map((key) => (
            <button
              key={key}
              type="button"
              onClick={() => setManualOverride({ atTick: tick, value: key })}
              className={`rounded-md px-2.5 py-1 capitalize transition-colors ${
                scenario === key
                  ? "bg-white text-slate-950 font-semibold shadow-xs"
                  : "text-slate-400 hover:text-white"
              }`}
            >
              {key}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
        <div className="rounded-xl bg-slate-800/60 p-3.5 border border-slate-700/50">
          <div className="flex items-center justify-between text-[11px] text-slate-400">
            <span>MRR Projeté</span>
            <span className="text-emerald-400 font-medium">{data.delta}</span>
          </div>
          <div className="mt-1.5 text-base font-bold tracking-tight text-white">
            {data.mrr}
          </div>
        </div>
        <div className="rounded-xl bg-slate-800/60 p-3.5 border border-slate-700/50">
          <div className="text-[11px] text-slate-400">Marge Nette</div>
          <div className="mt-1.5 text-base font-bold tracking-tight text-emerald-400">
            {data.margin}
          </div>
        </div>
        <div className="rounded-xl bg-slate-800/60 p-3.5 border border-slate-700/50">
          <div className="text-[11px] text-slate-400">Trésorerie à 6 mois</div>
          <div className="mt-1.5 text-base font-bold tracking-tight text-sky-400">
            {data.cash}
          </div>
        </div>
      </div>

      <div className="rounded-xl bg-slate-900/80 p-4 border border-slate-800">
        <div className="mb-3 flex items-center justify-between text-[11px] text-slate-400">
          <span className="font-medium text-slate-300">Encaissements mensuels (M1 – M6)</span>
          <span className="inline-flex items-center gap-1.5 text-emerald-400">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
            Synchronisé
          </span>
        </div>
        <div className="flex h-24 items-end gap-2.5">
          {data.bars.map((height, idx) => (
            <div key={idx} className="flex flex-1 flex-col items-center gap-1.5">
              <div className="w-full rounded-md bg-slate-800/80 h-20 flex items-end overflow-hidden p-0.5">
                <div
                  className="w-full rounded-sm bg-sky-500/90 transition-all duration-700"
                  style={{ height: `${height}%` }}
                />
              </div>
              <span className="text-[10px] font-medium text-slate-500">M{idx + 1}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function EduFlowDemo({ tick }: { tick: number }) {
  const [modeOverride, setModeOverride] = useState<{
    atTick: number;
    value: "semaine" | "weekend";
  } | null>(null);
  const [quizOverride, setQuizOverride] = useState<{
    atTick: number;
    value: boolean;
  } | null>(null);

  const mode =
    modeOverride && modeOverride.atTick === tick
      ? modeOverride.value
      : tick % 2 === 0
        ? "semaine"
        : "weekend";
  const quizAnswered =
    quizOverride && quizOverride.atTick === tick
      ? quizOverride.value
      : tick % 3 === 2;

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2 text-xs font-semibold text-slate-200">
          <span className="flex h-6 w-6 items-center justify-center rounded-md bg-indigo-500/15 text-indigo-400">
            <BookOpen className="h-3.5 w-3.5" />
          </span>
          Suivi de cohorte hybride
        </div>
        <div className="flex gap-1 rounded-lg bg-slate-800/90 p-1 text-[11px] border border-slate-700/60">
          <button
            type="button"
            onClick={() => setModeOverride({ atTick: tick, value: "semaine" })}
            className={`rounded-md px-2.5 py-1 transition-colors ${
              mode === "semaine"
                ? "bg-white text-slate-950 font-semibold shadow-xs"
                : "text-slate-400 hover:text-white"
            }`}
          >
            Semaine · En ligne
          </button>
          <button
            type="button"
            onClick={() => setModeOverride({ atTick: tick, value: "weekend" })}
            className={`rounded-md px-2.5 py-1 transition-colors ${
              mode === "weekend"
                ? "bg-emerald-500 text-white font-semibold shadow-xs"
                : "text-slate-400 hover:text-white"
            }`}
          >
            Week-end · Présentiel
          </button>
        </div>
      </div>

      <div className="rounded-xl bg-slate-800/60 p-4 border border-slate-700/50 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="inline-flex items-center gap-2 text-xs font-semibold text-white">
            <Calendar className="h-3.5 w-3.5 text-sky-400" />
            {mode === "semaine"
              ? "Lun – Ven : Modules guidés & mentorat asynchrone"
              : "Sam – Dim / Fériés : Atelier pratique en présentiel"}
          </span>
          <span className="text-xs font-semibold text-emerald-400">
            {mode === "semaine" ? "68 % complété" : "92 % complété"}
          </span>
        </div>
        <div className="h-2 w-full rounded-full bg-slate-700/80 overflow-hidden">
          <div
            className={`h-full rounded-full transition-all duration-700 ${
              mode === "semaine" ? "w-[68%] bg-sky-500" : "w-[92%] bg-emerald-500"
            }`}
          />
        </div>
        <p className="text-xs text-slate-300 leading-relaxed">
          {mode === "semaine"
            ? "Séance active : Validation des API REST avec Zod et exercices corrigés (45 min)."
            : "Atelier en salle : Revue de code en binôme, tests d'intégration et mise en production."}
        </p>
      </div>

      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 rounded-xl bg-slate-900/80 p-3.5 border border-slate-800">
        <div className="text-xs text-slate-300">
          Évaluation rapide :{" "}
          <span className="text-white font-medium">
            Valider chaque payload côté serveur ?
          </span>
        </div>
        <button
          type="button"
          onClick={() =>
            setQuizOverride({ atTick: tick, value: !quizAnswered })
          }
          className={`inline-flex items-center justify-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors shrink-0 ${
            quizAnswered
              ? "bg-emerald-500/20 text-emerald-300 border border-emerald-500/40"
              : "bg-sky-600 text-white hover:bg-sky-500"
          }`}
        >
          <CheckCircle2 className="h-3.5 w-3.5" />
          {quizAnswered ? "Acquis (+20 pts)" : "Oui, systématiquement"}
        </button>
      </div>
    </div>
  );
}

function SecuMeshDemo({ tick }: { tick: number }) {
  const [isolatedOverride, setIsolatedOverride] = useState<{
    atTick: number;
    value: boolean;
  } | null>(null);

  const isolated =
    isolatedOverride && isolatedOverride.atTick === tick
      ? isolatedOverride.value
      : tick % 2 === 1;

  const events = [
    { id: "EVT-901", path: "/api/auth/token", status: "200 OK · 18 ms", level: "safe" },
    {
      id: "EVT-902",
      path: "/api/comments (rafale 140 req/s)",
      status: isolated ? "Isolé · Rate-Limit" : "Anomalie détectée",
      level: isolated ? "mitigated" : "alert",
    },
    { id: "EVT-903", path: "/api/elearning", status: "200 OK · Validé", level: "safe" },
  ];

  return (
    <div className="space-y-3.5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2 text-xs font-semibold text-slate-200">
          {isolated ? (
            <ShieldCheck className="h-4 w-4 text-emerald-400" />
          ) : (
            <ShieldAlert className="h-4 w-4 text-amber-400" />
          )}
          Journal de supervision Zero-Trust
        </div>
        <button
          type="button"
          onClick={() =>
            setIsolatedOverride({ atTick: tick, value: !isolated })
          }
          className={`rounded-lg px-3 py-1 text-[11px] font-semibold transition-colors ${
            isolated
              ? "bg-emerald-500/20 text-emerald-300 border border-emerald-500/40"
              : "bg-amber-500 text-slate-950 hover:bg-amber-400"
          }`}
        >
          {isolated ? "Trafic assaini" : "Isoler le flux"}
        </button>
      </div>

      <div className="space-y-2">
        {events.map((evt) => (
          <div
            key={evt.id}
            className={`flex flex-col sm:flex-row sm:items-center justify-between gap-1.5 rounded-xl px-3.5 py-2.5 border text-xs transition-all ${
              evt.level === "alert"
                ? "bg-amber-500/10 border-amber-500/35 text-amber-200"
                : evt.level === "mitigated"
                  ? "bg-emerald-500/10 border-emerald-500/35 text-emerald-200"
                  : "bg-slate-800/60 border-slate-700/50 text-slate-300"
            }`}
          >
            <div>
              <span className="font-mono text-[10px] opacity-65 mr-2">{evt.id}</span>
              <span className="font-medium">{evt.path}</span>
            </div>
            <span className="text-[11px] font-semibold">{evt.status}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function AgroTraceDemo({ tick }: { tick: number }) {
  const hubs = [
    { name: "Entrepôt Lyon-Nord", temp: "2,4 °C", humidity: "64 %", status: "Conforme" },
    { name: "Camion Frigo #14", temp: "3,1 °C", humidity: "61 %", status: "En transit" },
    { name: "Plateforme Marseille", temp: "1,9 °C", humidity: "66 %", status: "Livré · QR OK" },
  ];
  const [hubOverride, setHubOverride] = useState<{
    atTick: number;
    value: number;
  } | null>(null);

  const selectedHub =
    hubOverride && hubOverride.atTick === tick
      ? hubOverride.value
      : tick % hubs.length;

  const hub = hubs[selectedHub];

  return (
    <div className="space-y-3.5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2 text-xs font-semibold text-slate-200">
          <Thermometer className="h-4 w-4 text-sky-400" />
          Télémétrie chaîne du froid
        </div>
        <span className="rounded-full bg-emerald-500/15 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-300 border border-emerald-500/30">
          {hub.status}
        </span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
        {hubs.map((h, i) => (
          <button
            key={h.name}
            type="button"
            onClick={() => setHubOverride({ atTick: tick, value: i })}
            className={`rounded-xl p-2.5 text-left border transition-all ${
              selectedHub === i
                ? "bg-sky-500/15 border-sky-400 text-white"
                : "bg-slate-800/60 border-slate-700/50 text-slate-400 hover:text-white"
            }`}
          >
            <div className="text-[10px] font-medium opacity-75">Point 0{i + 1}</div>
            <div className="mt-0.5 text-xs font-semibold truncate">{h.name}</div>
          </button>
        ))}
      </div>

      <div className="grid grid-cols-2 gap-3 rounded-xl bg-slate-900/80 p-3.5 border border-slate-800">
        <div>
          <div className="text-[11px] text-slate-400">Température relevée</div>
          <div className="mt-0.5 text-lg font-bold text-sky-300">{hub.temp}</div>
          <div className="text-[10px] text-emerald-400">Plage autorisée : 0 °C – 4 °C</div>
        </div>
        <div>
          <div className="text-[11px] text-slate-400">Hygrométrie</div>
          <div className="mt-0.5 text-lg font-bold text-white">{hub.humidity}</div>
          <div className="text-[10px] text-slate-400">Dernier relevé : il y a 2 s</div>
        </div>
      </div>
    </div>
  );
}

function DemoViewport({
  kind,
  tick,
}: {
  kind: DemoKind;
  tick: number;
}) {
  switch (kind) {
    case "finpulse":
      return <FinPulseDemo tick={tick} />;
    case "eduflow":
      return <EduFlowDemo tick={tick} />;
    case "secumesh":
      return <SecuMeshDemo tick={tick} />;
    case "agrotrace":
      return <AgroTraceDemo tick={tick} />;
  }
}

export function InteractiveProjectDemo({
  project,
  compact = false,
}: {
  project: ProjectItem;
  compact?: boolean;
}) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [inViewport, setInViewport] = useState(false);
  const [manualPaused, setManualPaused] = useState(false);
  const [tick, setTick] = useState(0);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setInViewport(entry.isIntersecting);
      },
      { threshold: 0.35 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const isPlaying = inViewport && !manualPaused;

  useEffect(() => {
    if (!isPlaying) return;
    const interval = setInterval(() => {
      setTick((t) => t + 1);
    }, 2600);
    return () => clearInterval(interval);
  }, [isPlaying]);

  return (
    <article
      ref={containerRef}
      className="group overflow-hidden rounded-3xl border border-slate-200/90 bg-white shadow-sm transition-shadow hover:shadow-xl"
    >
      <div className={`grid ${compact ? "grid-cols-1" : "lg:grid-cols-12"}`}>
        {/* Left: Polished SaaS Browser Window Preview */}
        <div
          className={`${
            compact ? "" : "lg:col-span-7"
          } min-w-0 flex flex-col justify-between bg-slate-100 p-3 sm:p-5 border-b lg:border-b-0 lg:border-r border-slate-200/80`}
        >
          <div className="flex flex-1 flex-col overflow-hidden rounded-2xl border border-slate-800 bg-[#0B1120] text-white shadow-lg">
            {/* Realistic Browser Toolbar */}
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800/90 bg-slate-900/95 px-3.5 py-2.5">
              <div className="flex items-center gap-3 min-w-0">
                <div className="flex items-center gap-1.5 shrink-0">
                  <span className="h-2.5 w-2.5 rounded-full bg-slate-700" />
                  <span className="h-2.5 w-2.5 rounded-full bg-slate-700" />
                  <span className="h-2.5 w-2.5 rounded-full bg-slate-700" />
                </div>
                <div className="flex items-center gap-1.5 rounded-md bg-slate-950/80 px-2.5 py-1 text-[11px] text-slate-400 border border-slate-800 truncate">
                  <Lock className="h-3 w-3 text-emerald-500 shrink-0" />
                  <span className="truncate">{DEMO_URLS[project.demoKind]}</span>
                </div>
              </div>

              <div className="flex items-center gap-1.5 shrink-0">
                <button
                  type="button"
                  onClick={() => setManualPaused((p) => !p)}
                  className="inline-flex items-center gap-1 rounded-md border border-slate-700/80 bg-slate-800/80 px-2.5 py-1 text-[11px] font-medium text-slate-200 hover:border-slate-500 hover:text-white transition-colors"
                  aria-label={isPlaying ? "Mettre en pause" : "Reprendre la démonstration"}
                >
                  {isPlaying ? (
                    <>
                      <Pause className="h-3 w-3" /> Pause
                    </>
                  ) : (
                    <>
                      <Play className="h-3 w-3" /> Lecture
                    </>
                  )}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setTick(0);
                    setManualPaused(false);
                  }}
                  className="inline-flex items-center rounded-md border border-slate-700/80 bg-slate-800/80 p-1 text-slate-300 hover:border-slate-500 hover:text-white transition-colors"
                  aria-label="Réinitialiser la démonstration"
                  title="Réinitialiser"
                >
                  <RotateCcw className="h-3 w-3" />
                </button>
              </div>
            </div>

            {/* Interactive SaaS App Body */}
            <div className="flex-1 p-4 sm:p-5">
              <DemoViewport kind={project.demoKind} tick={tick} />
            </div>
          </div>
        </div>

        {/* Right: Executive Case Study */}
        <div
          className={`${
            compact ? "" : "lg:col-span-5"
          } min-w-0 flex flex-col justify-between p-6 sm:p-7`}
        >
          <div>
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="rounded-full bg-sky-50 px-3 py-1 text-xs font-semibold text-sky-700">
                {project.category}
              </span>
              <span className="text-xs font-medium text-slate-400">
                {project.year} · {project.clientSector}
              </span>
            </div>

            <h3 className="mt-3.5 text-xl font-bold tracking-tight text-slate-950">
              {project.title}
            </h3>
            <p className="mt-1 text-sm font-medium text-sky-700">
              {project.subtitle}
            </p>
            <p className="mt-3 text-sm leading-relaxed text-slate-600">
              {project.summary}
            </p>

            {!compact && (
              <div className="mt-4 space-y-2 rounded-xl bg-slate-50 p-4 text-xs text-slate-600 border border-slate-100">
                <p>
                  <strong className="text-slate-900">Enjeu :</strong>{" "}
                  {project.challenge}
                </p>
                <p>
                  <strong className="text-slate-900">Solution déployée :</strong>{" "}
                  {project.solution}
                </p>
              </div>
            )}
          </div>

          <div className="mt-6 space-y-4">
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 border-t border-slate-100 pt-4">
              {project.impactMetrics.map((metric) => (
                <div key={metric.label}>
                  <div className="text-base font-extrabold text-slate-950">
                    {metric.value}
                  </div>
                  <div className="text-[11px] text-slate-500">{metric.label}</div>
                </div>
              ))}
            </div>

            <div className="flex flex-wrap gap-1.5">
              {project.stack.map((tech) => (
                <span
                  key={tech}
                  className="rounded-md border border-slate-200 bg-slate-50 px-2.5 py-0.5 text-[11px] font-medium text-slate-600"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </article>
  );
}
