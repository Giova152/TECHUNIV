export type RdStatus = "En exploration" | "Prototype" | "Pilote";

export interface RdProject {
  id: string;
  code: string;
  title: string;
  axis: string;
  status: RdStatus;
  progress: number;
  problemStatement: string;
  hypothesis: string;
  experiments: string[];
  nextMilestones: string[];
  technologies: string[];
}

export const RD_PROJECTS: RdProject[] = [
  {
    id: "sovereign-ai-agents",
    code: "R&D-01",
    title: "Agents IA souverains & RAG vérifiable pour PME",
    axis: "Intelligence Artificielle Appliquée",
    status: "Pilote",
    progress: 78,
    problemStatement:
      "Les PME souhaitent exploiter leurs bases documentaires (contrats, procédures, tickets) via l'IA, mais se heurtent aux risques d'hallucinations et de fuite de données confidentielles.",
    hypothesis:
      "Un pipeline RAG hybride combinant anonymisation locale des entités sensibles, citations obligatoires par paragraphe et modèles open-weight hébergés en Europe offre une fiabilité exploitable en production.",
    experiments: [
      "Benchmark de précision sur 1 500 documents métiers français avec citations traçables.",
      "Filtre PII automatique (noms, IBAN, emails) avant toute inférence distante.",
      "Évaluation du coût par millier de requêtes comparé aux API propriétaires.",
    ],
    nextMilestones: [
      "Déploiement pilote chez deux cabinets partenaires au T1.",
      "Publication d'un retour d'expérience open-source sur le blog TECHUNIV.",
    ],
    technologies: ["TypeScript", "pgvector", "LLM Open-Weight", "Guardrails", "Eval Harness"],
  },
  {
    id: "adaptive-elearning-engine",
    code: "R&D-02",
    title: "Ingénierie pédagogique adaptative & maquettes dynamiques",
    axis: "EdTech & Apprentissage Augmenté",
    status: "Prototype",
    progress: 64,
    problemStatement:
      "Les catalogues de formation statiques peinent à répondre à l'hétérogénéité des profils (reconversion, perfectionnement, disponibilité semaine vs week-end).",
    hypothesis:
      "La génération dynamique de maquettes de formation modulaires — croisant niveau initial, format hybride et objectif professionnel — augmente significativement la pertinence des parcours.",
    experiments: [
      "Modélisation d'une matrice de compétences multi-niveaux (Débutant → Avancé).",
      "Moteur de recommandation intégré directement à l'espace E-learning TECHUNIV.",
      "Tests utilisateurs sur la lisibilité des plannings hybrides semaine / week-end.",
    ],
    nextMilestones: [
      "Ajout d'un test de positionnement technique de 5 minutes avant génération.",
      "Intégration d'un suivi de portfolio de compétences pour les apprenants.",
    ],
    technologies: ["Next.js", "Zod", "Graph de compétences", "Email Templating"],
  },
  {
    id: "low-carbon-edge-web",
    code: "R&D-03",
    title: "Architectures Web Edge & sobriété numérique mesurable",
    axis: "Éco-conception & Performance",
    status: "Prototype",
    progress: 55,
    problemStatement:
      "L'alourdissement continu des applications web modernes dégrade l'expérience sur réseaux mobiles contraints et accroît inutilement la consommation énergétique.",
    hypothesis:
      "En combinant rendu partiel (PPR), hydratation ciblée au viewport et budgets carbone automatisés en CI, on peut diviser par 3 le poids transféré sans sacrifier la richesse interactive.",
    experiments: [
      "Mesure comparative d'empreinte JS entre SPA classique et React Server Components.",
      "Autoplay conditionné au viewport (`IntersectionObserver`) pour les composants animés.",
      "Tableau de bord interne de suivi des Core Web Vitals par déploiement Vercel.",
    ],
    nextMilestones: [
      "Création d'un outil d'audit éco-conception accessible aux clients TECHUNIV.",
    ],
    technologies: ["Next.js 16", "PPR", "Web Vitals", "IntersectionObserver", "Vercel Edge"],
  },
  {
    id: "automated-appsec-guard",
    code: "R&D-04",
    title: "Garde-fous AppSec automatisés pour équipes agiles",
    axis: "Cybersécurité Applicative",
    status: "En exploration",
    progress: 35,
    problemStatement:
      "Les petites structures manquent de temps pour mener des audits de sécurité réguliers, exposant leurs API et formulaires à des régressions silencieuses.",
    hypothesis:
      "Un kit de politiques déclaratives (validation, headers, rate-limiting, détection de secrets) vérifié automatiquement à chaque pull request réduit drastiquement les vulnérabilités courantes.",
    experiments: [
      "Analyse automatisée des configurations HTTP et schémas de validation API.",
      "Prototypage d'un score de posture sécurité compréhensible par les non-techniciens.",
    ],
    nextMilestones: [
      "Intégration en GitHub Action réutilisable sur l'ensemble des projets clients.",
    ],
    technologies: ["OWASP ASVS", "Static Analysis", "GitHub Actions", "Zero-Trust"],
  },
];
