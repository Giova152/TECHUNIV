"use client";

import Link from "next/link";
import { useState } from "react";
import { MessageSquare, X, ClipboardList, GraduationCap, Mail } from "lucide-react";

export function QuickAssistButton() {
  const [open, setOpen] = useState(false);

  return (
    <div className="fixed bottom-5 right-5 z-40 flex flex-col items-end gap-2.5">
      {open && (
        <div className="w-[calc(100vw-2.5rem)] max-w-xs rounded-2xl border border-slate-200 bg-white p-4 shadow-2xl space-y-3">
          <div className="flex items-center justify-between border-b border-slate-100 pb-2">
            <div>
              <div className="text-xs font-bold text-slate-950">
                Assistance directe TECHUNIV
              </div>
              <div className="flex items-center gap-1.5 text-[11px] text-emerald-600 font-medium">
                <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
                Réponse sous 24–48 h ouvrées
              </div>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="rounded-lg p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-700"
              aria-label="Fermer l'assistant"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          <div className="space-y-2 text-xs">
            <Link
              href="/besoins-clients"
              onClick={() => setOpen(false)}
              className="flex items-center gap-2.5 rounded-xl border border-slate-200 p-2.5 hover:border-sky-400 hover:bg-sky-50 transition-colors"
            >
              <ClipboardList className="h-4 w-4 text-sky-600 shrink-0" />
              <div>
                <div className="font-semibold text-slate-900">Demander un devis</div>
                <div className="text-[11px] text-slate-500">Qualifier votre besoin client</div>
              </div>
            </Link>

            <Link
              href="/e-learning"
              onClick={() => setOpen(false)}
              className="flex items-center gap-2.5 rounded-xl border border-slate-200 p-2.5 hover:border-sky-400 hover:bg-sky-50 transition-colors"
            >
              <GraduationCap className="h-4 w-4 text-indigo-600 shrink-0" />
              <div>
                <div className="font-semibold text-slate-900">Maquette formation</div>
                <div className="text-[11px] text-slate-500">Présentiel, En ligne ou Hybride</div>
              </div>
            </Link>

            <a
              href="mailto:contact@techuniv.fr"
              className="flex items-center gap-2.5 rounded-xl border border-slate-200 p-2.5 hover:border-emerald-400 hover:bg-emerald-50 transition-colors"
            >
              <Mail className="h-4 w-4 text-emerald-600 shrink-0" />
              <div>
                <div className="font-semibold text-slate-900">contact@techuniv.fr</div>
                <div className="text-[11px] text-slate-500">Écrire directement par email</div>
              </div>
            </a>
          </div>
        </div>
      )}

      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className="inline-flex items-center gap-2 rounded-full bg-slate-900 px-4 py-3 text-xs sm:text-sm font-semibold text-white shadow-lg ring-2 ring-white/80 hover:bg-sky-600 transition-all"
        aria-label="Ouvrir l'assistance directe TECHUNIV"
      >
        <MessageSquare className="h-4 w-4 text-sky-400" />
        <span className="hidden sm:inline">Besoin d&apos;aide ?</span>
      </button>
    </div>
  );
}
