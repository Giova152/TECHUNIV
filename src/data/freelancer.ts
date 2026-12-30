export interface EditorialNote {
  id: string;
  date: string;
  tag: string;
  title: string;
  excerpt: string;
  body: string;
}

export const FREELANCER_PROFILE = {
  brand: "TECHUNIV",
  headline: "Bâtir des systèmes utiles, transmettre avec exigence, explorer demain.",
  role: "Fondateur & Ingénieur Freelance — Services Informatiques, R&D & Formation",
  location: "Afrique de l'Ouest & Europe · Interventions en présentiel, à distance & hybride",
  availability: "Disponible pour nouveaux projets & cohortes de formation",
  manifesto: [
    "TECHUNIV est née d'une conviction simple : la transformation digitale ne doit jamais être un vernis technologique réservé aux grands groupes. Chaque PME, chaque indépendant, chaque porteur de projet mérite des outils numériques fiables, sobres, sécurisés et pensés pour durer.",
    "En tant que micro-entreprise agile, j'assume une approche artisanale et rigoureuse de l'ingénierie logicielle. Cela signifie un interlocuteur unique qui comprend à la fois les enjeux métiers, l'architecture technique, la performance en production et l'accompagnement humain.",
    "Trois piliers guident chaque journée chez TECHUNIV : livrer des solutions concrètes qui créent de la valeur mesurable, investir du temps en Recherche & Développement pour anticiper les mutations technologiques (IA souveraine, éco-conception, cybersécurité), et partager ce savoir à travers des formations pragmatiques accessibles à tous les rythmes de vie.",
  ],
  pillars: [
    {
      title: "Ingénierie pragmatique",
      description:
        "Privilégier la clarté architecturale, la sécurité dès la conception et la maintenabilité plutôt que la complexité inutile.",
    },
    {
      title: "R&D continue",
      description:
        "Consacrer une part dédiée de notre activité à l'expérimentation pour apporter à nos clients des innovations éprouvées et non des promesses.",
    },
    {
      title: "Transmission & impact humain",
      description:
        "Rendre les compétences numériques accessibles grâce à des formats flexibles — notamment le modèle hybride semaine/week-end.",
    },
  ],
  strategicRoadmap: [
    {
      horizon: "2024 – 2025",
      title: "Fondations & Expertise Terrain",
      detail:
        "Lancement de TECHUNIV, réalisation des premières plateformes métiers (SaaS, EdTech, IoT, Sécurité) et structuration d'une méthodologie de livraison exigeante.",
    },
    {
      horizon: "2026",
      title: "Accélération R&D & E-learning Hybride",
      detail:
        "Ouverture du laboratoire R&D (IA souveraine, sobriété web) et déploiement de l'offre de formation sur mesure avec génération de maquettes personnalisées.",
    },
    {
      horizon: "2027+",
      title: "Écosystème de Solutions & Partenariats",
      detail:
        "Co-construction de produits numériques open-core, réseau de mentors spécialisés et accompagnement durable des entreprises en transition numérique.",
    },
  ],
  notes: [
    {
      id: "note-1",
      date: "Décembre 2026",
      tag: "Orientation stratégique",
      title: "Pourquoi nous publions ouvertement nos pistes de R&D",
      excerpt:
        "La transparence technique crée de meilleures collaborations que les discours commerciaux.",
      body: "Partager nos expérimentations — y compris celles qui sont encore au stade de prototype — permet à nos clients et partenaires de comprendre notre manière de résoudre les problèmes, d'échanger sur des cas concrets et parfois de co-financer des pilotes à fort impact.",
    },
    {
      id: "note-2",
      date: "Novembre 2026",
      tag: "Retour d'expérience",
      title: "Ce que 50+ échanges clients m'ont appris sur la qualification de projet",
      excerpt:
        "Un bon cahier des charges commence par trois questions simples : quel problème, pour qui, et comment mesure-t-on le succès ?",
      body: "Trop de projets échouent parce qu'on discute de technologies avant de clarifier la valeur attendue. C'est pourquoi le formulaire de besoins TECHUNIV guide chaque porteur de projet pour structurer ses objectifs, ses contraintes de délai et ses priorités dès le premier contact.",
    },
    {
      id: "note-3",
      date: "Octobre 2026",
      tag: "Pédagogie",
      title: "Former des profils en reconversion : l'importance du rythme hybride",
      excerpt:
        "Apprendre un métier technique tout en travaillant demande un cadre bienveillant mais structuré.",
      body: "En combinant autonomie guidée en semaine et pratique encadrée en présentiel les week-ends ou jours fériés, nous levons le principal frein à la montée en compétences des adultes actifs.",
    },
  ] satisfies EditorialNote[],
};
