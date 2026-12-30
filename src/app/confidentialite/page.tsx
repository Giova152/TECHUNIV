import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Politique de confidentialité",
  description: "Traitement des données personnelles et sécurité des formulaires sur TECHUNIV.",
};

export default function ConfidentialitePage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-14 sm:px-6 lg:px-8 space-y-8">
      <header className="space-y-2 border-b border-slate-200 pb-6">
        <span className="font-mono text-xs font-bold uppercase tracking-wider text-sky-700">
          Protection des données
        </span>
        <h1 className="text-3xl font-extrabold text-slate-950">
          Politique de confidentialité
        </h1>
      </header>

      <div className="space-y-6 text-sm leading-relaxed text-slate-700">
        <section className="space-y-2">
          <h2 className="text-lg font-bold text-slate-950">1. Données collectées</h2>
          <p>
            TECHUNIV collecte uniquement les informations strictement nécessaires au
            traitement de vos demandes via les formulaires de besoins clients,
            d&apos;inscription E-learning et de commentaires du blog (nom, adresse email,
            préférences de formation ou description de projet).
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-lg font-bold text-slate-950">2. Finalité &amp; non-revente</h2>
          <p>
            Vos données servent exclusivement à préparer vos maquettes de formation,
            qualifier votre projet informatique et vous répondre dans les meilleurs
            délais. Elles ne sont jamais vendues ni cédées à des tiers commerciaux.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-lg font-bold text-slate-950">3. Vos droits</h2>
          <p>
            Vous pouvez demander l&apos;accès, la rectification ou la suppression de vos
            données à tout moment en écrivant à{" "}
            <a href="mailto:contact@techuniv.fr" className="font-semibold text-sky-700 underline">
              contact@techuniv.fr
            </a>
            .
          </p>
        </section>
      </div>
    </div>
  );
}
