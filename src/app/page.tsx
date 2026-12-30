import Link from "next/link";
import Image from "next/image";
import { Suspense } from "react";
import { connection } from "next/server";
import { ArrowRight, GraduationCap } from "lucide-react";
import {
  getAllBlogPosts,
  getAllProjects,
  getAllRdProjects,
  getFreelancerProfile,
  getSiteSettings,
} from "@/lib/storage";
import { InteractiveProjectDemo } from "@/components/InteractiveProjectDemo";
import { DigitalMaturityQuiz } from "@/components/DigitalMaturityQuiz";
import { TestimonialsAndFaq } from "@/components/TestimonialsAndFaq";

async function HomeContent() {
  await connection();
  const [settings, projects, posts, rdProjects, freelancer] = await Promise.all([
    getSiteSettings(),
    getAllProjects(),
    getAllBlogPosts(),
    getAllRdProjects(),
    getFreelancerProfile(),
  ]);

  const featuredProjects = projects.slice(0, 2);
  const featuredPosts = posts.slice(0, 3);

  return (
    <div className="flex flex-col">
      {/* HERO */}
      <section className="relative overflow-hidden bg-gradient-to-b from-slate-50 via-white to-slate-50/70">
        <div className="mx-auto max-w-7xl px-4 pb-16 pt-12 sm:px-6 sm:pb-20 sm:pt-16 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-6 min-w-0 space-y-6">
              <p className="text-xs font-semibold uppercase tracking-widest text-sky-700">
                {settings.heroTagline}
              </p>

              <h1 className="text-3xl font-extrabold tracking-tight text-slate-950 sm:text-5xl leading-[1.12]">
                {settings.heroHeadlineStart}
                <span className="text-sky-600">{settings.heroHeadlineAccent}</span>
                {settings.heroHeadlineEnd}
              </h1>

              <p className="text-base sm:text-lg leading-relaxed text-slate-600 max-w-xl">
                {settings.heroDescription}
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <Link
                  href="/besoins-clients"
                  className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-full bg-sky-600 px-6 py-3 text-sm font-semibold text-white shadow-md shadow-sky-600/20 hover:bg-sky-700 transition-all"
                >
                  Présenter mon projet
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  href="/e-learning"
                  className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-full border border-slate-200 bg-white px-6 py-3 text-sm font-semibold text-slate-800 hover:border-slate-300 hover:bg-slate-50 transition-colors shadow-2xs"
                >
                  <GraduationCap className="h-4 w-4 text-sky-600" />
                  Demander une formation
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6 min-w-0">
              <div className="relative overflow-hidden rounded-3xl border border-slate-200/80 bg-white shadow-xl shadow-slate-900/5">
                <div className="relative aspect-[16/10] w-full">
                  <Image
                    src="/images/hero-workspace.jpg"
                    alt="Ingénieur TECHUNIV travaillant sur une plateforme analytique"
                    fill
                    priority
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Metrics Strip */}
          <div className="mt-14 grid grid-cols-2 gap-4 rounded-2xl border border-slate-200/80 bg-white p-6 shadow-xs lg:grid-cols-4 lg:gap-0 lg:divide-x lg:divide-slate-200/80">
            {[
              { value: "+35", label: "Projets web & métiers déployés" },
              { value: "98 %", label: "Taux de satisfaction client" },
              { value: "120+", label: "Apprenants formés" },
              { value: settings.responseSla, label: "Prise en charge de vos demandes" },
            ].map((stat) => (
              <div key={stat.label} className="lg:px-6 first:lg:pl-2 last:lg:pr-2">
                <div className="text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-950">
                  {stat.value}
                </div>
                <div className="mt-1 text-xs sm:text-sm text-slate-500">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* EXPERTISE / 4 PILLARS */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-widest text-sky-700">
            Positionnement TECHUNIV
          </p>
          <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-slate-950">
            Une plateforme unifiée entre production, innovation et pédagogie
          </h2>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {[
            {
              num: "01",
              title: "Services & Développement",
              desc: "Applications web SaaS, portails métiers, API sécurisées et refonte de systèmes d'information.",
              href: "/besoins-clients",
              cta: "Qualifier un besoin",
            },
            {
              num: "02",
              title: "Réalisations Interactives",
              desc: "Projets concrets illustrés par des démonstrations interactives en conditions réelles.",
              href: "/realisations",
              cta: "Explorer les réalisations",
            },
            {
              num: "03",
              title: "Recherche & Développement",
              desc: "Expérimentations en IA souveraine, sobriété numérique, sécurité applicative et EdTech.",
              href: "/rd",
              cta: "Découvrir le pôle R&D",
            },
            {
              num: "04",
              title: "Apprentissage en Ligne",
              desc: "Parcours sur mesure (Présentiel, En ligne ou Hybride) avec maquettes adaptées par email.",
              href: "/e-learning",
              cta: "Configurer ma formation",
            },
          ].map((item) => (
            <div
              key={item.title}
              className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 shadow-2xs transition-all hover:border-slate-300 hover:shadow-md"
            >
              <div>
                <span className="text-xs font-bold tracking-wider text-sky-700">
                  {item.num}
                </span>
                <h3 className="mt-3 text-lg font-bold text-slate-950">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  {item.desc}
                </p>
              </div>
              <Link
                href={item.href}
                className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-sky-700 hover:text-sky-900"
              >
                {item.cta}
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          ))}
        </div>
      </section>

      {/* REALISATIONS */}
      <section className="border-y border-slate-200 bg-white py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-widest text-sky-700">
                Réalisations &amp; Démonstrations
              </p>
              <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-slate-950">
                Des projets livrés, à explorer en direct
              </h2>
              <p className="mt-2 text-sm text-slate-600">
                Explorez nos solutions en conditions réelles : chaque interface
                s&apos;anime automatiquement à l&apos;affichage et reste entièrement
                interactive.
              </p>
            </div>
            <Link
              href="/realisations"
              className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-5 py-2.5 text-sm font-semibold text-slate-900 hover:border-slate-300 hover:bg-slate-50 transition-colors"
            >
              Voir toutes les réalisations ({projects.length})
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-10 space-y-8">
            {featuredProjects.map((project) => (
              <InteractiveProjectDemo key={project.id} project={project} />
            ))}
          </div>
        </div>
      </section>

      {/* MOT DU FREELANCER SPOTLIGHT */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="overflow-hidden rounded-3xl border border-slate-800 bg-slate-950 text-white shadow-xl">
          <div className="grid gap-8 p-8 sm:p-12 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-8 min-w-0 space-y-5">
              <p className="text-xs font-semibold uppercase tracking-widest text-sky-400">
                Mot du freelancer
              </p>
              <h2 className="text-2xl sm:text-3xl font-extrabold leading-tight">
                « {freelancer.headline} »
              </h2>
              <p className="text-sm sm:text-base leading-relaxed text-slate-300">
                {freelancer.manifesto[0]}
              </p>
              <div className="pt-2">
                <Link
                  href="/mot-du-freelancer"
                  className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-sm font-semibold text-slate-950 hover:bg-slate-100 transition-colors"
                >
                  Lire l&apos;édito complet &amp; la vision stratégique
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-4 min-w-0 space-y-4 rounded-2xl border border-slate-800 bg-slate-900/70 p-6">
              <div className="flex items-center gap-3.5">
                <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-full border border-slate-700">
                  <Image
                    src="/images/founder-portrait.jpg"
                    alt="Fondateur de TECHUNIV"
                    fill
                    sizes="56px"
                    className="object-cover"
                  />
                </div>
                <div>
                  <div className="font-bold text-white">Fondateur TECHUNIV</div>
                  <div className="text-xs text-slate-400">
                    Ingénieur Freelance &amp; Formateur
                  </div>
                </div>
              </div>
              <ul className="space-y-2.5 border-t border-slate-800 pt-4 text-xs text-slate-300">
                {freelancer.pillars.map((p) => (
                  <li key={p.title} className="leading-relaxed">
                    <strong className="text-white">{p.title} :</strong>{" "}
                    {p.description}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* R&D PREVIEW */}
      <section className="border-t border-slate-200 bg-slate-50 py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-widest text-sky-700">
                Recherche &amp; Développement
              </p>
              <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-slate-950">
                Nos pistes d&apos;expérimentation actuelles
              </h2>
            </div>
            <Link
              href="/rd"
              className="inline-flex items-center gap-2 text-sm font-semibold text-sky-700 hover:text-sky-900"
            >
              Découvrir tous les travaux R&amp;D
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {rdProjects.slice(0, 2).map((rd) => (
              <div
                key={rd.id}
                className="rounded-2xl border border-slate-200 bg-white p-6 shadow-2xs space-y-4"
              >
                <div className="flex items-center justify-between gap-2 text-xs">
                  <span className="font-semibold text-sky-700">
                    {rd.code} · {rd.axis}
                  </span>
                  <span className="font-semibold text-slate-500">
                    {rd.status}
                  </span>
                </div>
                <h3 className="text-lg font-bold text-slate-950">{rd.title}</h3>
                <p className="text-sm leading-relaxed text-slate-600">
                  {rd.problemStatement}
                </p>
                <div>
                  <div className="flex justify-between text-xs text-slate-500 mb-1.5">
                    <span>Avancement des expérimentations</span>
                    <span className="font-semibold text-slate-900">
                      {rd.progress} %
                    </span>
                  </div>
                  <div className="h-1.5 rounded-full bg-slate-100 overflow-hidden">
                    <div
                      className="h-full rounded-full bg-sky-600"
                      style={{ width: `${rd.progress}%` }}
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* INTERACTIVE DIGITAL MATURITY QUIZ */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 w-full">
        <DigitalMaturityQuiz />
      </section>

      {/* METHODOLOGY, TESTIMONIALS & FAQ */}
      <TestimonialsAndFaq />

      {/* BLOG PREVIEW */}
      <section className="border-t border-slate-200 bg-white py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-xs font-semibold uppercase tracking-widest text-sky-700">
                Blog Interactif
              </p>
              <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-slate-950">
                Tutoriels techniques &amp; réflexions numériques
              </h2>
            </div>
            <Link
              href="/blog"
              className="inline-flex items-center gap-2 text-sm font-semibold text-sky-700 hover:text-sky-900"
            >
              Tous les articles
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {featuredPosts.map((post) => (
              <article
                key={post.slug}
                className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 hover:border-slate-300 hover:shadow-md transition-all"
              >
                <div>
                  <span className="text-xs font-semibold uppercase tracking-wider text-sky-700">
                    {post.categoryLabel}
                  </span>
                  <h3 className="mt-2.5 text-base font-bold text-slate-950 leading-snug">
                    <Link href={`/blog/${post.slug}`} className="hover:text-sky-700">
                      {post.title}
                    </Link>
                  </h3>
                  <p className="mt-2 text-sm text-slate-600 line-clamp-3">
                    {post.excerpt}
                  </p>
                </div>
                <Link
                  href={`/blog/${post.slug}`}
                  className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold text-sky-700 hover:text-sky-900"
                >
                  Lire l&apos;article et réagir
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* E-LEARNING CTA BANNER */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 w-full">
        <div className="rounded-3xl bg-slate-900 p-8 sm:p-12 text-white flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8 shadow-lg">
          <div className="max-w-2xl space-y-3">
            <p className="text-xs font-semibold uppercase tracking-widest text-sky-400">
              E-learning &amp; Formations TECHUNIV
            </p>
            <h2 className="text-2xl sm:text-3xl font-extrabold">
              Présentiel, En ligne ou Hybride (semaine + week-ends / jours fériés)
            </h2>
            <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
              Indiquez votre niveau, votre format idéal et vos perspectives
              professionnelles pour recevoir par email vos maquettes de formation
              personnalisées.
            </p>
          </div>
          <Link
            href="/e-learning"
            className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-white px-6 py-3.5 text-sm font-bold text-slate-950 shadow-sm hover:bg-slate-100 transition-colors"
          >
            Configurer ma formation
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>
    </div>
  );
}

export default function HomePage() {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-7xl px-4 py-24 text-center text-sm text-slate-500">
          Chargement...
        </div>
      }
    >
      <HomeContent />
    </Suspense>
  );
}
