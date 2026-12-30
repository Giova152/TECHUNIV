import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { TechunivLogo } from "./TechunivLogo";

export function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-slate-950 text-slate-400">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand & Summary */}
          <div className="lg:col-span-4 space-y-4">
            <Link href="/" className="inline-flex items-center gap-2.5">
              <TechunivLogo className="h-8 w-8 shrink-0" />
              <span className="text-lg font-extrabold tracking-tight text-white">
                TECH<span className="text-sky-400">UNIV</span>
              </span>
            </Link>
            <p className="text-sm leading-relaxed text-slate-400 max-w-sm">
              Micro-entreprise spécialisée dans les services informatiques, la
              transformation digitale, la Recherche &amp; Développement et la
              formation en ligne ou hybride.
            </p>
            <div className="pt-1 text-xs text-slate-400 space-y-1">
              <div>
                <a
                  href="mailto:contact@techuniv.fr"
                  className="font-medium text-slate-200 hover:text-sky-400 transition-colors"
                >
                  contact@techuniv.fr
                </a>
              </div>
              <div>Afrique de l&apos;Ouest &amp; Europe · Présentiel &amp; À distance</div>
            </div>
          </div>

          {/* Navigation: Plateforme */}
          <div className="lg:col-span-2">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-white">
              Plateforme
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link href="/" className="hover:text-white transition-colors">
                  Accueil
                </Link>
              </li>
              <li>
                <Link href="/realisations" className="hover:text-white transition-colors">
                  Réalisations
                </Link>
              </li>
              <li>
                <Link href="/rd" className="hover:text-white transition-colors">
                  Recherche &amp; R&amp;D
                </Link>
              </li>
              <li>
                <Link href="/mot-du-freelancer" className="hover:text-white transition-colors">
                  Mot du freelancer
                </Link>
              </li>
            </ul>
          </div>

          {/* Navigation: Services & Ressources */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-white">
              Services &amp; Formations
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link href="/besoins-clients" className="hover:text-white transition-colors">
                  Formulaire de besoins clients
                </Link>
              </li>
              <li>
                <Link href="/e-learning" className="hover:text-white transition-colors">
                  E-learning &amp; Maquettes
                </Link>
              </li>
              <li>
                <Link href="/blog" className="hover:text-white transition-colors">
                  Blog &amp; Tutoriels
                </Link>
              </li>
              <li>
                <Link href="/#diagnostic" className="hover:text-white transition-colors">
                  Diagnostic digital
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact & CTA */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-white">
              Accompagnement
            </h3>
            <p className="text-sm leading-relaxed text-slate-400">
              Un projet logiciel ou un besoin de formation ? Réponse garantie sous
              24 à 48 h ouvrées.
            </p>
            <div>
              <Link
                href="/besoins-clients"
                className="inline-flex items-center gap-2 whitespace-nowrap rounded-full bg-sky-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-sky-500 transition-colors"
              >
                Démarrer un projet
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
            <p className="text-xs text-slate-500">
              Lun – Sam · 08h30 – 19h00 · Virements, cartes &amp; paiements locaux
            </p>
          </div>
        </div>

        {/* Bottom Legal Bar */}
        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-slate-800/80 pt-6 text-xs text-slate-500 sm:flex-row sm:items-center">
          <p>© 2026 TECHUNIV. Tous droits réservés.</p>
          <div className="flex items-center gap-6">
            <Link href="/mentions-legales" className="hover:text-slate-300 transition-colors">
              Mentions légales
            </Link>
            <Link href="/confidentialite" className="hover:text-slate-300 transition-colors">
              Confidentialité
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
