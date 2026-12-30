import { escapeHtml } from "./security";

export type LearningFormat = "presentiel" | "en_ligne" | "hybride";
export type CandidateLevel = "debutant" | "intermediaire" | "avance";
export type LearningPerspective =
  | "acquisition_competences"
  | "insertion_professionnelle"
  | "reconversion_professionnelle"
  | "activite_independante"
  | "perfectionnement_professionnel";

export type TrainingDomain =
  | "fullstack"
  | "ia_data"
  | "cloud_devops"
  | "cybersecurite"
  | "transformation_digitale";

export interface TrainingRequestInput {
  fullName: string;
  email: string;
  phone?: string;
  domain: TrainingDomain;
  format: LearningFormat;
  level: CandidateLevel;
  perspectives: LearningPerspective[];
  availabilityNotes?: string;
}

export interface MaquetteModule {
  code: string;
  title: string;
  hours: number;
  deliverable: string;
}

export interface TrainingMaquette {
  code: string;
  title: string;
  subtitle: string;
  recommendedTag: string;
  totalHours: number;
  durationWeeks: number;
  scheduleSummary: string;
  prerequisites: string;
  modules: MaquetteModule[];
  careerSupport: string[];
  evaluationMethod: string;
}

export const FORMAT_LABELS: Record<
  LearningFormat,
  { label: string; shortLabel: string; schedule: string }
> = {
  presentiel: {
    label: "Présentiel",
    shortLabel: "Présentiel",
    schedule:
      "Sessions immersives en salle / laboratoire technique (3 jours/semaine ou bootcamp intensif) avec encadrement direct du formateur.",
  },
  en_ligne: {
    label: "En ligne",
    shortLabel: "100 % En ligne",
    schedule:
      "Classes virtuelles en direct (2 soirs/semaine), capsules vidéo à la demande, exercices corrigés et mentorat individuel en visioconférence.",
  },
  hybride: {
    label:
      "Hybride : apprentissage en ligne pendant la semaine et présentiel les week-ends ou jours fériés",
    shortLabel: "Hybride (Semaine en ligne + Week-ends / Jours fériés en présentiel)",
    schedule:
      "Du lundi au vendredi : modules interactifs et mentorat en ligne à votre rythme (4 à 6 h). Week-ends ou jours fériés : ateliers pratiques intensifs en présentiel (7 h/jour) axés sur les projets réels.",
  },
};

export const LEVEL_LABELS: Record<
  CandidateLevel,
  { label: string; prerequisites: string; hoursMultiplier: number }
> = {
  debutant: {
    label: "Débutant",
    prerequisites:
      "Aucun prérequis technique avancé. Aisance bureautique, curiosité et motivation pour pratiquer chaque semaine.",
    hoursMultiplier: 1.25,
  },
  intermediaire: {
    label: "Intermédiaire",
    prerequisites:
      "Bases solides en logique informatique ou première expérience pratique dans le domaine visé.",
    hoursMultiplier: 1,
  },
  avance: {
    label: "Avancé",
    prerequisites:
      "Pratique professionnelle confirmée. Le parcours cible l'architecture, la performance, la sécurité et le passage à l'échelle.",
    hoursMultiplier: 0.85,
  },
};

export const PERSPECTIVE_LABELS: Record<
  LearningPerspective,
  { label: string; supportItem: string }
> = {
  acquisition_competences: {
    label: "Acquisition de nouvelles compétences",
    supportItem:
      "Attestation de compétences TECHUNIV et feuille de route d'auto-formation continue sur 6 mois.",
  },
  insertion_professionnelle: {
    label: "Insertion professionnelle",
    supportItem:
      "Atelier CV technique, portfolio GitHub évalué, et 2 simulations d'entretiens techniques avec débriefing.",
  },
  reconversion_professionnelle: {
    label: "Reconversion professionnelle",
    supportItem:
      "Accompagnement pas-à-pas à la transition métier, projet fil rouge déployé en production et mentorat renforcé.",
  },
  activite_independante: {
    label: "Développement d'une activité indépendante",
    supportItem:
      "Module bonus Freelance : cadrage d'offres techniques, chiffrage/devis, relation client et sécurisation des livrables.",
  },
  perfectionnement_professionnel: {
    label: "Perfectionnement professionnel",
    supportItem:
      "Étude de cas issue de votre contexte d'entreprise et revue d'architecture personnalisée.",
  },
};

export const DOMAIN_CATALOG: Record<
  TrainingDomain,
  {
    label: string;
    primaryTitle: Record<CandidateLevel, string>;
    subtitle: string;
    modulesByLevel: Record<CandidateLevel, MaquetteModule[]>;
    complementaryTitle: string;
    complementaryModules: MaquetteModule[];
  }
> = {
  fullstack: {
    label: "Développement Web Full-Stack (Next.js / TypeScript)",
    primaryTitle: {
      debutant: "Fondamentaux du Développement Web Moderne & React",
      intermediaire: "Ingénierie Full-Stack TypeScript, Next.js & API Sécurisées",
      avance: "Architecture Web Haute Performance, Edge & Scalabilité",
    },
    subtitle:
      "Concevoir, sécuriser et déployer des applications web modernes de bout en bout sur Vercel et Cloud.",
    modulesByLevel: {
      debutant: [
        {
          code: "MOD-1",
          title: "HTML5 sémantique, CSS moderne & Tailwind CSS responsive",
          hours: 20,
          deliverable: "Site vitrine responsive accessible mobile-first",
        },
        {
          code: "MOD-2",
          title: "JavaScript moderne (ES2025) & bases de TypeScript",
          hours: 24,
          deliverable: "Mini-application interactive typée",
        },
        {
          code: "MOD-3",
          title: "React & Next.js App Router : composants, états et formulaires",
          hours: 28,
          deliverable: "Application multipage avec API interne",
        },
        {
          code: "MOD-4",
          title: "Git, sécurité de base et déploiement continu sur Vercel",
          hours: 14,
          deliverable: "Projet fil rouge publié en production",
        },
      ],
      intermediaire: [
        {
          code: "MOD-1",
          title: "TypeScript avancé & modélisation de domaine robuste",
          hours: 16,
          deliverable: "Librairie métier validée par Zod",
        },
        {
          code: "MOD-2",
          title: "Next.js App Router, Server Components & API REST sécurisées",
          hours: 24,
          deliverable: "Plateforme SaaS complète avec authentification",
        },
        {
          code: "MOD-3",
          title: "Bases de données relationnelles (PostgreSQL) & optimisation",
          hours: 18,
          deliverable: "Schéma normalisé, migrations et requêtes indexées",
        },
        {
          code: "MOD-4",
          title: "Tests automatisés, Core Web Vitals & CI/CD Vercel",
          hours: 14,
          deliverable: "Pipeline qualité prêt pour la production",
        },
      ],
      avance: [
        {
          code: "MOD-1",
          title: "Partial Prerendering, Cache Components & stratégies de cache",
          hours: 14,
          deliverable: "Audit & refonte temps de réponse < 100 ms",
        },
        {
          code: "MOD-2",
          title: "Sécurité applicative OWASP, durcissement API & observabilité",
          hours: 16,
          deliverable: "Matrice de sécurité & instrumentation OpenTelemetry",
        },
        {
          code: "MOD-3",
          title: "Architectures modulaires, files asynchrones & résilience",
          hours: 18,
          deliverable: "Système distribué tolérant aux pannes",
        },
      ],
    },
    complementaryTitle: "Atelier Complémentaire : Éco-conception & Déploiement Production",
    complementaryModules: [
      {
        code: "COMP-1",
        title: "Optimisation Lighthouse, accessibilité WCAG et SEO technique",
        hours: 10,
        deliverable: "Rapport d'audit 95+ sur les 4 scores Lighthouse",
      },
      {
        code: "COMP-2",
        title: "Monitoring, gestion des erreurs et maintenance évolutive",
        hours: 8,
        deliverable: "Tableau de bord d'observabilité opérationnel",
      },
    ],
  },
  ia_data: {
    label: "Intelligence Artificielle Appliquée & Data Engineering",
    primaryTitle: {
      debutant: "Découverte Pratique de la Data & de l'IA Générative",
      intermediaire: "Intégration d'Agents IA, RAG & Pipelines Data en Production",
      avance: "Architectures IA Souveraines, Évaluation & MLOps",
    },
    subtitle:
      "Maîtriser les usages concrets de l'IA, la qualité des données et l'intégration sécurisée dans les produits.",
    modulesByLevel: {
      debutant: [
        {
          code: "MOD-1",
          title: "Python essentiel pour l'analyse de données",
          hours: 22,
          deliverable: "Notebook d'analyse automatisée",
        },
        {
          code: "MOD-2",
          title: "Comprendre les LLM, le prompt engineering structuré et les biais",
          hours: 18,
          deliverable: "Assistant métier cadré et fiable",
        },
        {
          code: "MOD-3",
          title: "Visualisation de données et tableaux de bord décisionnels",
          hours: 20,
          deliverable: "Dashboard KPI interactif",
        },
      ],
      intermediaire: [
        {
          code: "MOD-1",
          title: "Pipelines RAG : embeddings, indexation vectorielle et citations",
          hours: 20,
          deliverable: "Moteur de recherche documentaire vérifiable",
        },
        {
          code: "MOD-2",
          title: "Sorties structurées, appels d'outils (Tool Calling) & API IA",
          hours: 20,
          deliverable: "Agent métier intégré à une application web",
        },
        {
          code: "MOD-3",
          title: "Gouvernance, confidentialité RGPD et maîtrise des coûts tokens",
          hours: 14,
          deliverable: "Charte d'architecture IA souveraine",
        },
      ],
      avance: [
        {
          code: "MOD-1",
          title: "Évaluation automatisée (Evals), guardrails et anti-hallucination",
          hours: 16,
          deliverable: "Harnais d'évaluation continue CI/CD",
        },
        {
          code: "MOD-2",
          title: "Orchestration multi-agents & modèles open-weight hébergés",
          hours: 18,
          deliverable: "Prototype souverain benchmarké",
        },
        {
          code: "MOD-3",
          title: "Observabilité, latence de streaming et sécurité des prompts",
          hours: 12,
          deliverable: "Audit complet d'un système IA en production",
        },
      ],
    },
    complementaryTitle: "Atelier Complémentaire : Gouvernance & Souveraineté Numérique",
    complementaryModules: [
      {
        code: "COMP-1",
        title: "Conformité AI Act / RGPD appliquée aux projets d'entreprise",
        hours: 8,
        deliverable: "Grille d'analyse de risques IA",
      },
      {
        code: "COMP-2",
        title: "Anonymisation des données sensibles avant inférence",
        hours: 8,
        deliverable: "Middleware de filtrage PII fonctionnel",
      },
    ],
  },
  cloud_devops: {
    label: "Cloud, DevOps & Automatisation CI/CD",
    primaryTitle: {
      debutant: "Initiation Linux, Conteneurs Docker & Déploiement Cloud",
      intermediaire: "Automatisation CI/CD, Infrastructure as Code & Observabilité",
      avance: "Résilience Cloud-Native, FinOps & Plateformes Haute Disponibilité",
    },
    subtitle:
      "Industrialiser la livraison logicielle avec des pipelines fiables, reproductibles et maîtrisés.",
    modulesByLevel: {
      debutant: [
        {
          code: "MOD-1",
          title: "Administration Linux, réseau de base et automatisation Shell",
          hours: 20,
          deliverable: "Scripts d'administration reproductibles",
        },
        {
          code: "MOD-2",
          title: "Conteneurisation avec Docker & Docker Compose",
          hours: 22,
          deliverable: "Stack applicative conteneurisée complète",
        },
        {
          code: "MOD-3",
          title: "Premiers pipelines GitHub Actions & déploiement Cloud",
          hours: 18,
          deliverable: "Déploiement automatisé sur chaque commit",
        },
      ],
      intermediaire: [
        {
          code: "MOD-1",
          title: "CI/CD avancé : tests, scans sécurité et environnements de preview",
          hours: 18,
          deliverable: "Workflow de livraison multi-environnements",
        },
        {
          code: "MOD-2",
          title: "Infrastructure as Code & gestion sécurisée des secrets",
          hours: 20,
          deliverable: "Infrastructure déclarative versionnée",
        },
        {
          code: "MOD-3",
          title: "Logs structurés, métriques et alertes de production",
          hours: 16,
          deliverable: "Stack de supervision opérationnelle",
        },
      ],
      avance: [
        {
          code: "MOD-1",
          title: "Architectures multi-régions, Edge & stratégies de reprise (PRA)",
          hours: 16,
          deliverable: "Plan de continuité testé en conditions réelles",
        },
        {
          code: "MOD-2",
          title: "FinOps, optimisation des coûts cloud et sobriété infrastructure",
          hours: 14,
          deliverable: "Plan d'optimisation chiffré (-30 % visé)",
        },
      ],
    },
    complementaryTitle: "Atelier Complémentaire : Sécurisation de la Chaîne Logicielle",
    complementaryModules: [
      {
        code: "COMP-1",
        title: "Durcissement d'images Docker et gestion des dépendances",
        hours: 8,
        deliverable: "Checklist DevSecOps automatisée",
      },
    ],
  },
  cybersecurite: {
    label: "Cybersécurité Applicative & Réseaux",
    primaryTitle: {
      debutant: "Fondamentaux de la Cybersécurité & Hygiène Numérique",
      intermediaire: "Sécurité des Applications Web (OWASP) & Audit Technique",
      avance: "Architecture Zero-Trust, Détection & Réponse aux Incidents",
    },
    subtitle:
      "Protéger les applications, les API et les infrastructures face aux menaces contemporaines.",
    modulesByLevel: {
      debutant: [
        {
          code: "MOD-1",
          title: "Panorama des menaces, réseaux TCP/IP et cryptographie pratique",
          hours: 20,
          deliverable: "Cartographie des risques d'une PME",
        },
        {
          code: "MOD-2",
          title: "Sécurisation des postes, authentification MFA et gestion d'accès",
          hours: 18,
          deliverable: "Plan d'hygiène sécurité déployable",
        },
        {
          code: "MOD-3",
          title: "Introduction aux vulnérabilités Web (XSS, CSRF, SQLi)",
          hours: 20,
          deliverable: "Atelier de correction de failles sur lab dédié",
        },
      ],
      intermediaire: [
        {
          code: "MOD-1",
          title: "OWASP Top 10 & sécurisation approfondie des API modernes",
          hours: 22,
          deliverable: "API durcie avec tests d'intrusion guidés",
        },
        {
          code: "MOD-2",
          title: "Gestion d'identité (OAuth2, OIDC, JWT) et contrôle d'accès",
          hours: 18,
          deliverable: "Architecture d'authentification vérifiée",
        },
        {
          code: "MOD-3",
          title: "Journalisation, détection d'anomalies et conformité RGPD",
          hours: 14,
          deliverable: "Rapport d'audit sécurité exécutif",
        },
      ],
      avance: [
        {
          code: "MOD-1",
          title: "Modélisation de menaces (Threat Modeling) & Zero-Trust",
          hours: 16,
          deliverable: "Dossier d'architecture Zero-Trust complet",
        },
        {
          code: "MOD-2",
          title: "Simulation d'incident, remédiation et durcissement continu",
          hours: 16,
          deliverable: "Playbook de réponse à incident",
        },
      ],
    },
    complementaryTitle: "Atelier Complémentaire : Sensibilisation & Gouvernance Cyber",
    complementaryModules: [
      {
        code: "COMP-1",
        title: "Construire un plan de continuité et former les équipes non-IT",
        hours: 8,
        deliverable: "Kit de gouvernance cyber PME",
      },
    ],
  },
  transformation_digitale: {
    label: "Pilotage de Projets & Transformation Digitale",
    primaryTitle: {
      debutant: "Comprendre & Structurer la Transformation Digitale d'une Activité",
      intermediaire: "Piloter un Projet Numérique Agile, Produit & Automatisation",
      avance: "Stratégie SI, Gouvernance Digitale & Innovation Métier",
    },
    subtitle:
      "Aligner les outils numériques, les processus et les équipes pour générer un impact concret.",
    modulesByLevel: {
      debutant: [
        {
          code: "MOD-1",
          title: "Cartographie des processus et diagnostic de maturité digitale",
          hours: 16,
          deliverable: "Diagnostic complet d'une organisation",
        },
        {
          code: "MOD-2",
          title: "Rédiger un cahier des charges clair et choisir les bons outils",
          hours: 18,
          deliverable: "Expression de besoins structurée",
        },
        {
          code: "MOD-3",
          title: "Automatisation no-code / low-code et conduite du changement",
          hours: 16,
          deliverable: "Flux métier automatisé opérationnel",
        },
      ],
      intermediaire: [
        {
          code: "MOD-1",
          title: "Gestion de produit numérique : discovery, priorisation et KPIs",
          hours: 18,
          deliverable: "Roadmap produit trimestrielle",
        },
        {
          code: "MOD-2",
          title: "Architecture fonctionnelle, intégrations API et qualité logicielle",
          hours: 18,
          deliverable: "Dossier de cadrage technique et fonctionnel",
        },
        {
          code: "MOD-3",
          title: "Piloter un prestataire ou une équipe hybride avec agilité",
          hours: 14,
          deliverable: "Système de suivi et rituels projet",
        },
      ],
      avance: [
        {
          code: "MOD-1",
          title: "Schéma directeur SI, maîtrise budgétaire et ROI digital",
          hours: 16,
          deliverable: "Plan de transformation à 24 mois",
        },
        {
          code: "MOD-2",
          title: "Intégration IA, cybersécurité et souveraineté au niveau direction",
          hours: 14,
          deliverable: "Note stratégique pour comité de direction",
        },
      ],
    },
    complementaryTitle: "Atelier Complémentaire : Conduite du Changement & Adoption",
    complementaryModules: [
      {
        code: "COMP-1",
        title: "Accompagner les collaborateurs et mesurer l'adoption réelle",
        hours: 8,
        deliverable: "Plan de déploiement et indicateurs d'adoption",
      },
    ],
  },
};

export function generateTrainingMaquettes(
  input: TrainingRequestInput
): TrainingMaquette[] {
  const domainInfo = DOMAIN_CATALOG[input.domain];
  const formatInfo = FORMAT_LABELS[input.format];
  const levelInfo = LEVEL_LABELS[input.level];

  const baseModules = domainInfo.modulesByLevel[input.level];
  const totalPrimaryHours = baseModules.reduce((acc, m) => acc + m.hours, 0);
  const weeklyHours =
    input.format === "presentiel" ? 21 : input.format === "hybride" ? 12 : 8;
  const durationWeeks = Math.max(3, Math.ceil(totalPrimaryHours / weeklyHours));

  const careerSupport = input.perspectives.map(
    (p) => `${PERSPECTIVE_LABELS[p].label} — ${PERSPECTIVE_LABELS[p].supportItem}`
  );

  const primaryMaquette: TrainingMaquette = {
    code: `TU-${input.domain.slice(0, 3).toUpperCase()}-${input.level.slice(0, 3).toUpperCase()}`,
    title: domainInfo.primaryTitle[input.level],
    subtitle: domainInfo.subtitle,
    recommendedTag: "Maquette principale recommandée",
    totalHours: totalPrimaryHours,
    durationWeeks,
    scheduleSummary: formatInfo.schedule,
    prerequisites: levelInfo.prerequisites,
    modules: baseModules,
    careerSupport,
    evaluationMethod:
      "Évaluation continue sur cas pratiques + soutenance d'un projet fil rouge devant un mentor TECHUNIV.",
  };

  const complementaryHours = domainInfo.complementaryModules.reduce(
    (acc, m) => acc + m.hours,
    0
  );

  const complementaryMaquette: TrainingMaquette = {
    code: `TU-${input.domain.slice(0, 3).toUpperCase()}-PLUS`,
    title: domainInfo.complementaryTitle,
    subtitle:
      "Module d'approfondissement ciblé pour renforcer votre employabilité et la qualité professionnelle de vos réalisations.",
    recommendedTag: "Maquette complémentaire conseillée",
    totalHours: complementaryHours,
    durationWeeks: Math.max(2, Math.ceil(complementaryHours / 8)),
    scheduleSummary:
      input.format === "hybride"
        ? "Planifié en 2 séances week-end / jours fériés + ressources en ligne en semaine."
        : formatInfo.schedule,
    prerequisites: `Accessible en parallèle ou à la suite de la maquette ${primaryMaquette.code}.`,
    modules: domainInfo.complementaryModules,
    careerSupport: [
      "Revue individuelle du livrable final et recommandations personnalisées.",
    ],
    evaluationMethod: "Validation pratique sur livrable professionnel.",
  };

  return [primaryMaquette, complementaryMaquette];
}

export function buildTrainingEmailContent(
  input: TrainingRequestInput,
  maquettes: TrainingMaquette[],
  reference: string
): { subject: string; html: string; text: string } {
  const safeName = escapeHtml(input.fullName);
  const domainLabel = DOMAIN_CATALOG[input.domain].label;
  const formatLabel = FORMAT_LABELS[input.format].label;
  const levelLabel = LEVEL_LABELS[input.level].label;
  const perspectivesList = input.perspectives.map(
    (p) => PERSPECTIVE_LABELS[p].label
  );

  const subject = `[TECHUNIV] Vos maquettes de formation personnalisées (${reference})`;

  const maquettesHtml = maquettes
    .map(
      (m) => `
      <div style="border:1px solid #e2e8f0;border-radius:12px;padding:20px;margin-bottom:18px;background:#ffffff;">
        <div style="font-size:12px;font-weight:700;color:#0284c7;text-transform:uppercase;letter-spacing:0.05em;">
          ${escapeHtml(m.recommendedTag)} · ${escapeHtml(m.code)}
        </div>
        <h3 style="margin:6px 0 6px;font-size:18px;color:#0f172a;">${escapeHtml(m.title)}</h3>
        <p style="margin:0 0 12px;color:#475569;font-size:14px;line-height:1.5;">${escapeHtml(m.subtitle)}</p>
        <p style="margin:0 0 12px;font-size:13px;color:#0f172a;">
          <strong>Volume :</strong> ${m.totalHours} h · <strong>Durée estimée :</strong> ${m.durationWeeks} semaines
        </p>
        <p style="margin:0 0 12px;font-size:13px;color:#334155;">
          <strong>Organisation (${escapeHtml(FORMAT_LABELS[input.format].shortLabel)}) :</strong> ${escapeHtml(m.scheduleSummary)}
        </p>
        <table style="width:100%;border-collapse:collapse;font-size:13px;margin-top:8px;">
          <thead>
            <tr style="background:#f8fafc;text-align:left;">
              <th style="padding:8px;border-bottom:1px solid #e2e8f0;">Module</th>
              <th style="padding:8px;border-bottom:1px solid #e2e8f0;">Heures</th>
              <th style="padding:8px;border-bottom:1px solid #e2e8f0;">Livrable</th>
            </tr>
          </thead>
          <tbody>
            ${m.modules
              .map(
                (mod) => `
              <tr>
                <td style="padding:8px;border-bottom:1px solid #f1f5f9;"><strong>${escapeHtml(mod.code)}</strong> — ${escapeHtml(mod.title)}</td>
                <td style="padding:8px;border-bottom:1px solid #f1f5f9;white-space:nowrap;">${mod.hours} h</td>
                <td style="padding:8px;border-bottom:1px solid #f1f5f9;color:#475569;">${escapeHtml(mod.deliverable)}</td>
              </tr>`
              )
              .join("")}
          </tbody>
        </table>
        <div style="margin-top:12px;font-size:13px;color:#334155;">
          <strong>Accompagnement dédié :</strong>
          <ul style="margin:6px 0 0;padding-left:18px;">
            ${m.careerSupport.map((s) => `<li style="margin-bottom:4px;">${escapeHtml(s)}</li>`).join("")}
          </ul>
        </div>
      </div>`
    )
    .join("");

  const html = `<!DOCTYPE html>
<html lang="fr">
<head><meta charset="utf-8" /><title>${escapeHtml(subject)}</title></head>
<body style="margin:0;padding:24px;background:#f1f5f9;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif;color:#0f172a;">
  <div style="max-width:680px;margin:0 auto;background:#ffffff;border-radius:16px;overflow:hidden;border:1px solid #e2e8f0;">
    <div style="background:linear-gradient(135deg,#0f172a,#1e3a8a);padding:28px 24px;color:#ffffff;">
      <div style="font-size:12px;letter-spacing:0.12em;text-transform:uppercase;color:#7dd3fc;font-weight:700;">TECHUNIV · E-LEARNING &amp; FORMATIONS</div>
      <h1 style="margin:8px 0 4px;font-size:22px;">Vos maquettes de formation sur mesure</h1>
      <p style="margin:0;font-size:13px;color:#cbd5e1;">Référence dossier : ${escapeHtml(reference)}</p>
    </div>
    <div style="padding:24px;">
      <p style="margin:0 0 14px;font-size:15px;line-height:1.6;">Bonjour <strong>${safeName}</strong>,</p>
      <p style="margin:0 0 18px;font-size:14px;line-height:1.6;color:#334155;">
        Merci pour votre demande auprès de <strong>TECHUNIV</strong>. À partir de vos critères, nous avons préparé les maquettes de formation les plus adaptées à votre profil et à vos objectifs :
      </p>
      <div style="background:#f8fafc;border-radius:10px;padding:14px 16px;margin-bottom:20px;font-size:13px;line-height:1.6;border:1px solid #e2e8f0;">
        <div><strong>Domaine visé :</strong> ${escapeHtml(domainLabel)}</div>
        <div><strong>Format souhaité :</strong> ${escapeHtml(formatLabel)}</div>
        <div><strong>Niveau de base :</strong> ${escapeHtml(levelLabel)}</div>
        <div><strong>Perspectives :</strong> ${escapeHtml(perspectivesList.join(" · "))}</div>
      </div>
      ${maquettesHtml}
      <p style="margin:18px 0 0;font-size:13px;color:#475569;line-height:1.6;">
        Souhaitez-vous planifier un entretien d'orientation gratuit de 20 minutes pour affiner votre calendrier ? Répondez simplement à cet email en mentionnant votre référence <strong>${escapeHtml(reference)}</strong>.
      </p>
    </div>
    <div style="background:#f8fafc;padding:16px 24px;border-top:1px solid #e2e8f0;font-size:12px;color:#64748b;">
      TECHUNIV — Services Informatiques, R&amp;D &amp; Apprentissage en ligne · Transformation Digitale
    </div>
  </div>
</body>
</html>`;

  const text = [
    `Bonjour ${input.fullName},`,
    "",
    `Voici vos maquettes de formation TECHUNIV (Réf. ${reference}).`,
    `Domaine : ${domainLabel}`,
    `Format : ${formatLabel}`,
    `Niveau : ${levelLabel}`,
    `Perspectives : ${perspectivesList.join(", ")}`,
    "",
    ...maquettes.flatMap((m) => [
      `=== ${m.title} (${m.code} - ${m.totalHours}h / ${m.durationWeeks} semaines) ===`,
      `Organisation : ${m.scheduleSummary}`,
      ...m.modules.map((mod) => `- ${mod.code} ${mod.title} (${mod.hours}h) -> ${mod.deliverable}`),
      "",
    ]),
    "L'équipe TECHUNIV reste disponible pour un échange d'orientation.",
  ].join("\n");

  return { subject, html, text };
}
