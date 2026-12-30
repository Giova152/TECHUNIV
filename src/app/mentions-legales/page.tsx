import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Mentions légales",
  description: "Informations légales et éditoriales de la micro-entreprise TECHUNIV.",
};

export default function MentionsLegalesPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-14 sm:px-6 lg:px-8 space-y-8">
      <header className="space-y-2 border-b border-slate-200 pb-6">
        <span className="font-mono text-xs font-bold uppercase tracking-wider text-sky-700">
          Informations légales
        </span>
        <h1 className="text-3xl font-extrabold text-slate-950">Mentions légales</h1>
      </header>

      <div className="space-y-6 text-sm leading-relaxed text-slate-700">
        <section className="space-y-2">
          <h2 className="text-lg font-bold text-slate-950">1. Éditeur du site</h2>
          <p>
            Le présent site est édité par <strong>TECHUNIV</strong>, micro-entreprise
            spécialisée dans les services informatiques, le conseil en transformation
            digitale, la Recherche &amp; Développement et la formation professionnelle.
          </p>
          <p>
            Contact principal :{" "}
            <a href="mailto:contact@techuniv.fr" className="font-semibold text-sky-700 underline">
              contact@techuniv.fr
            </a>
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-lg font-bold text-slate-950">2. Hébergement</h2>
          <p>
            La plateforme est hébergée sur une infrastructure cloud haute disponibilité
            avec chiffrement TLS/HTTPS de bout en bout.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-lg font-bold text-slate-950">3. Propriété intellectuelle</h2>
          <p>
            L&apos;ensemble des contenus éditoriaux, tutoriels, maquettes de formation,
            démonstrations interactives et éléments graphiques présents sur ce site
            sont la propriété exclusive de TECHUNIV, sauf mention contraire.
          </p>
        </section>
      </div>
    </div>
  );
}
