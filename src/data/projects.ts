export type DemoKind = "finpulse" | "eduflow" | "secumesh" | "agrotrace";

export interface ProjectItem {
  id: string;
  title: string;
  subtitle: string;
  clientSector: string;
  category: "SaaS & Data" | "EdTech" | "Cybersécurité" | "IoT & Logistique";
  year: string;
  summary: string;
  challenge: string;
  solution: string;
  impactMetrics: { label: string; value: string }[];
  stack: string[];
  demoKind: DemoKind;
  demoCaption: string;
}

export const PROJECTS: ProjectItem[] = [
  {
    id: "finpulse-analytics",
    title: "FinPulse Analytics",
    subtitle: "Cockpit SaaS de pilotage financier et prévisions de trésorerie",
    clientSector: "PME & Cabinets de conseil",
    category: "SaaS & Data",
    year: "2026",
    summary:
      "Application web temps réel permettant aux dirigeants de suivre leur marge brute, leur trésorerie prévisionnelle et leurs alertes d'encaissement depuis une interface unifiée.",
    challenge:
      "Consolider des exports comptables hétérogènes en tableaux de bord lisibles sans latence, avec gestion fine des rôles utilisateurs.",
    solution:
      "Architecture Next.js + API analytique typée, moteur de scénarios interactifs et visualisation réactive à haute densité d'information.",
    impactMetrics: [
      { label: "Temps de reporting", value: "-68 %" },
      { label: "Latence moyenne API", value: "42 ms" },
      { label: "Adoption équipes", value: "96 %" },
    ],
    stack: ["Next.js", "TypeScript", "PostgreSQL", "Tailwind CSS", "Zod"],
    demoKind: "finpulse",
    demoCaption:
      "Démonstration interactive : simulez les scénarios de trésorerie et observez les KPIs se mettre à jour automatiquement.",
  },
  {
    id: "eduflow-lms",
    title: "EduFlow Hybrid LMS",
    subtitle: "Plateforme d'apprentissage hybride semaine / week-end",
    clientSector: "Organisme de formation tech",
    category: "EdTech",
    year: "2026",
    summary:
      "Environnement e-learning pensé pour les parcours hybrides : modules interactifs asynchrones en semaine, ateliers présentiels planifiés le week-end et suivi individualisé des acquis.",
    challenge:
      "Maintenir l'engagement des apprenants actifs en semaine et synchroniser les évaluations pratiques des sessions week-end.",
    solution:
      "Parcours adaptatif avec micro-quiz en direct, agenda hybride automatisé et génération de rapports de progression par compétence.",
    impactMetrics: [
      { label: "Taux de complétion", value: "91 %" },
      { label: "Satisfaction apprenants", value: "4,9/5" },
      { label: "Gain admin formateurs", value: "8 h/sem" },
    ],
    stack: ["React 19", "Next.js", "WebSockets", "Node.js", "Vercel"],
    demoKind: "eduflow",
    demoCaption:
      "Démonstration interactive : suivez le parcours hybride en lecture automatique ou testez la bascule Semaine / Week-end.",
  },
  {
    id: "secumesh-guard",
    title: "SecuMesh Guard",
    subtitle: "Console de supervision Zero-Trust et détection d'anomalies",
    clientSector: "Services numériques & Santé",
    category: "Cybersécurité",
    year: "2025",
    summary:
      "Tableau de bord de visibilité réseau et applicative analysant les flux entrants, isolant automatiquement les comportements suspects et documentant la conformité sécurité.",
    challenge:
      "Rendre les alertes de sécurité immédiatement actionnables pour des équipes IT réduites sans noyer les administrateurs sous les faux positifs.",
    solution:
      "Corrélation d'événements en flux continu, scoring de risque explicable et remédiation assistée en un clic.",
    impactMetrics: [
      { label: "Faux positifs réduits", value: "-74 %" },
      { label: "Détection moyenne", value: "< 1,8 s" },
      { label: "Disponibilité", value: "99,98 %" },
    ],
    stack: ["TypeScript", "Go", "OpenTelemetry", "PostgreSQL", "Docker"],
    demoKind: "secumesh",
    demoCaption:
      "Démonstration interactive : scan réseau en temps réel avec déclenchement automatique et isolation de menace simulée.",
  },
  {
    id: "agrotrace-iot",
    title: "AgroTrace IoT",
    subtitle: "Traçabilité logistique et télémétrie chaîne du froid",
    clientSector: "Agroalimentaire & Logistique",
    category: "IoT & Logistique",
    year: "2025",
    summary:
      "Supervision en continu de capteurs de température et d'humidité sur flotte frigorifique, avec alertes proactives et passeport qualité vérifiable par QR code.",
    challenge:
      "Garantir la continuité des relevés malgré des zones à faible connectivité et alerter avant toute rupture de la chaîne du froid.",
    solution:
      "Ingestion résiliente par lots, interface cartographique temps réel et moteur de seuils prédictifs.",
    impactMetrics: [
      { label: "Pertes évitées", value: "-41 %" },
      { label: "Capteurs actifs", value: "1 200+" },
      { label: "Conformité audits", value: "100 %" },
    ],
    stack: ["Next.js", "MQTT", "TimescaleDB", "Edge Functions", "Tailwind"],
    demoKind: "agrotrace",
    demoCaption:
      "Démonstration interactive : suivi en direct de capteurs simulés et bascule entre les nœuds logistiques.",
  },
];
