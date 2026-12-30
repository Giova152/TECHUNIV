export type BlogCategory = "tutoriel" | "reflexion";

export interface BlogSection {
  heading: string;
  paragraphs: string[];
  code?: {
    language: string;
    filename?: string;
    snippet: string;
  };
  callout?: string;
}

export interface BlogComment {
  id: string;
  slug: string;
  author: string;
  role?: string;
  content: string;
  createdAt: string;
  likes: number;
  parentId?: string;
}

export interface BlogPost {
  slug: string;
  title: string;
  excerpt: string;
  category: BlogCategory;
  categoryLabel: string;
  publishedAt: string;
  readingTime: string;
  author: {
    name: string;
    role: string;
  };
  tags: string[];
  featured?: boolean;
  sections: BlogSection[];
}

export const BLOG_POSTS: BlogPost[] = [
  {
    slug: "architectures-nextjs-performantes-et-securisees",
    title: "Construire une architecture Next.js résiliente, rapide et sécurisée en production",
    excerpt:
      "Guide pratique pour structurer un projet App Router moderne : validation Zod côté serveur, en-têtes de sécurité HTTP, rendu hybride et optimisation des performances Core Web Vitals.",
    category: "tutoriel",
    categoryLabel: "Tutoriel informatique",
    publishedAt: "2026-12-18",
    readingTime: "8 min",
    author: {
      name: "Fondateur TECHUNIV",
      role: "Architecte Logiciel & Formateur",
    },
    tags: ["Next.js", "TypeScript", "Sécurité", "Performance"],
    featured: true,
    sections: [
      {
        heading: "1. Séparer clairement la logique métier et les routes API",
        paragraphs: [
          "Lorsqu'une application web grandit, le piège le plus courant consiste à mélanger validation des entrées, règles métier et logique d'envoi réseau directement dans les composants ou les handlers HTTP.",
          "Chez TECHUNIV, nous isolons systématiquement les moteurs métier dans des modules TypeScript purs (`src/lib/`) et n'utilisons les Route Handlers que comme couche d'orchestration et de contrôle d'accès.",
        ],
        code: {
          language: "typescript",
          filename: "src/lib/validation.ts",
          snippet: `import { z } from "zod";

export const contactSchema = z.object({
  fullName: z.string().trim().min(2).max(100),
  email: z.string().trim().email(),
  projectType: z.enum(["web", "cloud", "ia", "audit"]),
  message: z.string().trim().min(20).max(2000),
});

export type ContactPayload = z.infer<typeof contactSchema>;`,
        },
      },
      {
        heading: "2. Sécuriser les en-têtes HTTP dès le déploiement",
        paragraphs: [
          "Avant même d'ajouter des couches complexes, quelques en-têtes HTTP bien configurés éliminent une large classe d'attaques : détournement de clic (clickjacking), MIME sniffing ou fuites de référent.",
          "Avec Vercel et Next.js, ces en-têtes peuvent être déclarés de manière centralisée dans `next.config.ts` pour couvrir l'ensemble des routes statiques et dynamiques.",
        ],
        callout:
          "Astuce TECHUNIV : combinez toujours les en-têtes de sécurité avec un honeypot anti-spam et une limitation de débit (rate-limiting) sur les formulaires publics.",
      },
      {
        heading: "3. Mesurer et préserver les Core Web Vitals",
        paragraphs: [
          "La performance n'est pas un luxe cosmétique : elle influence directement la conversion, le référencement et l'empreinte énergétique. Privilégiez les Server Components pour le contenu éditorial, chargez les animations interactives uniquement à l'entrée dans le viewport via `IntersectionObserver`, et limitez le JavaScript envoyé au client.",
        ],
      },
    ],
  },
  {
    slug: "ia-generative-pme-entre-opportunite-et-souverainete",
    title: "IA générative dans les PME : comment innover sans perdre sa souveraineté numérique ?",
    excerpt:
      "Au-delà de l'effet de mode, quelles sont les conditions réelles pour intégrer l'intelligence artificielle dans les processus métiers tout en maîtrisant ses données, ses coûts et sa gouvernance ?",
    category: "reflexion",
    categoryLabel: "Réflexion numérique",
    publishedAt: "2026-12-10",
    readingTime: "6 min",
    author: {
      name: "Fondateur TECHUNIV",
      role: "Architecte Logiciel & Formateur",
    },
    tags: ["IA", "Transformation Digitale", "Souveraineté", "Stratégie"],
    featured: true,
    sections: [
      {
        heading: "Sortir du « gadget IA » pour viser l'impact opérationnel",
        paragraphs: [
          "De nombreuses organisations déploient des assistants conversationnels génériques sans avoir cartographié leurs goulots d'étranglement réels. Résultat : un faible taux d'adoption au bout de trois mois.",
          "Une intégration réussie commence toujours par un irritant métier mesurable : qualification de demandes entrantes, synthèse documentaire, contrôle qualité automatisé ou assistance au support technique.",
        ],
      },
      {
        heading: "Maîtriser le cycle de vie des données sensibles",
        paragraphs: [
          "Envoyer des contrats clients, des devis ou des données RH vers des API grand public sans clause de non-réentraînement constitue un risque juridique et stratégique majeur.",
          "Nos travaux de R&D chez TECHUNIV explorent des architectures hybrides : filtrage/anonymisation locale avant appel API, couplée à des modèles ouverts hébergés en Europe pour les traitements critiques.",
        ],
        callout:
          "Règle d'or : ne connectez jamais une source de données métier à un LLM sans politique explicite de rétention zéro, journalisation des accès et validation humaine sur les décisions engageantes.",
      },
      {
        heading: "Former les équipes avant d'automatiser",
        paragraphs: [
          "La transformation digitale échoue rarement à cause du code ; elle échoue par manque d'appropriation humaine. Former les collaborateurs à l'esprit critique face aux sorties de l'IA reste l'investissement le plus rentable.",
        ],
      },
    ],
  },
  {
    slug: "intersection-observer-autoplay-demos-react",
    title: "Maîtriser IntersectionObserver en React : autoplay intelligent et zéro gaspillage CPU",
    excerpt:
      "Comment déclencher automatiquement des démonstrations interactives ou animations lorsqu'elles apparaissent à l'écran, puis les mettre en pause hors viewport pour préserver la batterie.",
    category: "tutoriel",
    categoryLabel: "Tutoriel informatique",
    publishedAt: "2026-11-28",
    readingTime: "7 min",
    author: {
      name: "Fondateur TECHUNIV",
      role: "Architecte Logiciel & Formateur",
    },
    tags: ["React", "UX", "Performance", "Frontend"],
    sections: [
      {
        heading: "Pourquoi éviter les écouteurs de scroll classiques ?",
        paragraphs: [
          "L'événement `window.onscroll` s'exécute des dizaines de fois par seconde sur le thread principal, provoquant des saccades (jank) particulièrement visibles sur mobile.",
          "L'API native `IntersectionObserver` délègue la détection de visibilité au navigateur de manière asynchrone, offrant une fluidité remarquable.",
        ],
        code: {
          language: "tsx",
          filename: "src/hooks/useViewportAutoplay.ts",
          snippet: `import { useEffect, useRef, useState } from "react";

export function useViewportAutoplay(threshold = 0.35) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { threshold }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [threshold]);

  return { ref, inView };
}`,
        },
      },
      {
        heading: "Respecter le contrôle utilisateur et prefers-reduced-motion",
        paragraphs: [
          "L'autoplay doit enrichir la découverte sans jamais devenir intrusif. Prévoyez toujours un bouton Pause/Lecture explicite et arrêtez les timers dès que l'utilisateur quitte la zone visible.",
        ],
      },
    ],
  },
  {
    slug: "formation-hybride-le-modele-qui-reconcilie-emploi-et-montee-en-competences",
    title: "Formation hybride semaine/week-end : repenser l'apprentissage tech pour les actifs",
    excerpt:
      "Pourquoi le format hybride — théorie et pratique asynchrone en semaine, ateliers intensifs en présentiel le week-end — maximise la réussite en reconversion et perfectionnement.",
    category: "reflexion",
    categoryLabel: "Réflexion numérique",
    publishedAt: "2026-11-15",
    readingTime: "5 min",
    author: {
      name: "Fondateur TECHUNIV",
      role: "Architecte Logiciel & Formateur",
    },
    tags: ["E-learning", "Pédagogie", "Reconversion", "Hybride"],
    sections: [
      {
        heading: "Les limites du tout-à-distance et du tout-présentiel",
        paragraphs: [
          "Les formations 100 % en ligne souffrent souvent d'un isolement qui fait chuter le taux de complétion. À l'inverse, le 100 % présentiel en semaine exclut de fait les salariés, étudiants en alternance ou entrepreneurs déjà engagés.",
        ],
      },
      {
        heading: "La complémentarité du rythme hybride TECHUNIV",
        paragraphs: [
          "En combinant des capsules structurées, des exercices guidés et un mentorat en ligne du lundi au vendredi avec des séances pratiques intensives en présentiel les week-ends et jours fériés, chaque apprenant progresse à son rythme tout en bénéficiant de la dynamique collective et du débogage en direct.",
        ],
        callout:
          "Résultat observé sur nos parcours pilotes : une assimilation plus durable des concepts d'architecture et un taux d'aboutissement de projet final supérieur à 90 %.",
      },
    ],
  },
  {
    slug: "securiser-ses-apis-web-checklist-pratique",
    title: "Sécuriser ses API Web en 2026 : checklist pragmatique contre les failles OWASP",
    excerpt:
      "Validation stricte des schémas, protection contre les injections, gestion des secrets et limitation de débit : les réflexes essentiels pour livrer des API fiables.",
    category: "tutoriel",
    categoryLabel: "Tutoriel informatique",
    publishedAt: "2026-10-30",
    readingTime: "9 min",
    author: {
      name: "Fondateur TECHUNIV",
      role: "Architecte Logiciel & Formateur",
    },
    tags: ["Cybersécurité", "API", "OWASP", "Backend"],
    sections: [
      {
        heading: "Ne jamais faire confiance aux données entrantes",
        paragraphs: [
          "Toute requête HTTP — qu'elle provienne de votre propre frontend ou d'un client tiers — doit être considérée comme non fiable. La validation côté client améliore l'UX ; seule la validation côté serveur garantit la sécurité.",
        ],
        code: {
          language: "typescript",
          filename: "src/lib/sanitize.ts",
          snippet: `export function sanitizePlainText(input: string, maxLength = 1000): string {
  return input
    .replace(/[<>]/g, "")
    .replace(/\\s+/g, " ")
    .trim()
    .slice(0, maxLength);
}`,
        },
      },
      {
        heading: "Limiter l'abus et protéger les services externes",
        paragraphs: [
          "Les endpoints connectés à un service d'envoi d'emails ou à une API d'IA sont des cibles privilégiées pour les bots. Appliquez un rate-limiting par adresse IP, un champ honeypot invisible pour les humains et des quotas journaliers.",
        ],
      },
    ],
  },
  {
    slug: "dette-technique-et-sobriete-logicielle",
    title: "Sobriété logicielle : pourquoi moins de complexité produit de meilleurs logiciels",
    excerpt:
      "Microservices prématurés, empilement de dépendances et sur-ingénierie : retour d'expérience sur l'art de choisir l'architecture la plus simple qui résout durablement le problème.",
    category: "reflexion",
    categoryLabel: "Réflexion numérique",
    publishedAt: "2026-10-12",
    readingTime: "6 min",
    author: {
      name: "Fondateur TECHUNIV",
      role: "Architecte Logiciel & Formateur",
    },
    tags: ["Architecture", "Éco-conception", "Craftsmanship"],
    sections: [
      {
        heading: "Le coût caché de chaque dépendance ajoutée",
        paragraphs: [
          "Chaque bibliothèque tierce embarquée dans un projet représente une surface d'attaque supplémentaire, des mises à jour à maintenir et des kilo-octets téléchargés par vos utilisateurs.",
          "Avant d'installer un package, posez-vous une question simple : 30 lignes de TypeScript clair et testé ne suffisent-elles pas ?",
        ],
      },
      {
        heading: "Concevoir pour la maintenabilité à 3 ans",
        paragraphs: [
          "Un monolithe modulaire bien typé, documenté et déployé sur une infrastructure moderne bat presque toujours une architecture distribuée complexe pour une PME ou une startup en croissance.",
        ],
      },
    ],
  },
];

export const INITIAL_COMMENTS: BlogComment[] = [
  {
    id: "cmt-1",
    slug: "architectures-nextjs-performantes-et-securisees",
    author: "Amélie Laurent",
    role: "Lead Developer Frontend",
    content:
      "Très clair sur la séparation entre les modules métier et les Route Handlers ! L'astuce du honeypot combiné à Zod nous a déjà évité pas mal de spam sur nos formulaires.",
    createdAt: "2026-12-20T14:30:00.000Z",
    likes: 6,
  },
  {
    id: "cmt-2",
    slug: "architectures-nextjs-performantes-et-securisees",
    author: "Karim Benali",
    role: "CTO Freelance",
    content:
      "Merci pour ce retour structuré. Est-ce que vous recommandez aussi une CSP stricte en complément de X-Frame-Options ?",
    createdAt: "2026-12-22T09:15:00.000Z",
    likes: 3,
  },
  {
    id: "cmt-3",
    slug: "ia-generative-pme-entre-opportunite-et-souverainete",
    author: "Sophie Delacroix",
    role: "Directrice des Opérations",
    content:
      "Article très juste. Nous avons justement freiné un déploiement précipité pour d'abord cartographier nos flux documentaires et former nos chefs de projet.",
    createdAt: "2026-12-14T16:45:00.000Z",
    likes: 8,
  },
  {
    id: "cmt-4",
    slug: "formation-hybride-le-modele-qui-reconcilie-emploi-et-montee-en-competences",
    author: "Youssef Mansouri",
    role: "Développeur en reconversion",
    content:
      "Le format en ligne en semaine + présentiel le week-end correspond exactement à ce que je cherchais pour évoluer sans quitter mon poste actuel.",
    createdAt: "2026-11-21T11:20:00.000Z",
    likes: 5,
  },
];

export function getBlogPostBySlug(slug: string): BlogPost | undefined {
  return BLOG_POSTS.find((post) => post.slug === slug);
}
