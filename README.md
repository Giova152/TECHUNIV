# TECHUNIV — Plateforme de Services Informatiques, R&D & E-learning

Plateforme web complète conçue pour **TECHUNIV**, micro-entreprise spécialisée dans les services informatiques, la transformation digitale, la Recherche & Développement et la formation en ligne / hybride.

## Fonctionnalités implémentées

1. **Blog interactif (`/blog`, `/blog/[slug]`)**
   - Publication de tutoriels informatiques (avec blocs de code) et d'articles de réflexion numérique.
   - Recherche instantanée et filtrage par catégorie.
   - Espace de commentaires opérationnel (`/api/comments`) avec publication, réponses imbriquées, mentions « Utile », validation Zod, anti-spam honeypot et limitation de débit.
2. **Mot du freelancer (`/mot-du-freelancer`)**
   - Espace éditorial complet présentant le manifeste, les convictions d'ingénierie, la feuille de route stratégique (2024–2027+) et les carnets de bord.
3. **Réalisations avec démonstrations interactives en autoplay viewport (`/realisations`)**
   - 4 réalisations phares (*FinPulse Analytics*, *EduFlow Hybrid LMS*, *SecuMesh Guard*, *AgroTrace IoT*).
   - Démonstrations réellement interactives et animées déclenchées **automatiquement à l'apparition dans le viewport** via `IntersectionObserver` (et mises en pause hors viewport pour économiser les ressources), avec contrôles Lecture/Pause/Réinitialisation.
4. **Recherche & Développement (`/rd`)**
   - Présentation des problématiques de recherche actuelles, hypothèses, expérimentations menées, niveau de maturité et prochaines pistes.
5. **Formulaire de besoins clients (`/besoins-clients`)**
   - Qualification structurée des demandes (nature du besoin, priorités, enveloppe budgétaire, délai, contexte, coordonnées).
   - Pré-qualification automatique côté serveur (`/api/client-needs`), génération d'une référence dossier (`PRJ-YYYY-XXXXXX`), envoi d'accusé de réception par email (si configuré) et synthèse imprimable.
6. **Apprentissage en ligne / E-learning (`/e-learning`)**
   - Prise en compte exhaustive des critères :
     - **Format** : Présentiel, En ligne, ou Hybride (*apprentissage en ligne pendant la semaine et présentiel les week-ends ou jours fériés*).
     - **Niveau** : Débutant, Intermédiaire, Avancé.
     - **Perspectives** : Acquisition de nouvelles compétences, Insertion professionnelle, Reconversion professionnelle, Développement d'une activité indépendante, Perfectionnement professionnel.
   - **Moteur de maquettes & envoi d'email (`/api/elearning`)** : assemble dynamiquement des maquettes de formation adaptées (modules, volume horaire, calendrier, livrables, accompagnement) et envoie un email HTML personnalisé au candidat (avec aperçu immédiat dans l'interface).
7. **Panel d'administration (`/tnadmin`)**
   - Accès protégé par session cookie signée HMAC (`ADMIN_ACCESS_KEY`, valeur par défaut locale : `techuniv-admin-2026`).
   - Suivi et changement de statut des **besoins clients** et **demandes E-learning**, **modération des commentaires** du blog et vue d'ensemble du catalogue.
8. **Orientation complémentaire**
   - **Diagnostic de maturité digitale express** intégré sur la page d'accueil (`/#diagnostic`) avec calcul de score et recommandation personnalisée.

## Stack technique & Sécurité

- **Framework** : Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS v4.
- **Validation & Sécurité** : schémas `Zod` côté serveur, échappement HTML des emails, champs honeypot anti-bots, rate-limiting par IP sur les routes API, en-têtes HTTP de sécurité (`HSTS`, `X-Frame-Options`, `X-Content-Type-Options`, `Referrer-Policy`, `Permissions-Policy`) dans `next.config.ts`.

## Démarrage en local

```bash
npm install
cp .env.example .env.local
npm run dev
```

Ouvrir [http://localhost:3000](http://localhost:3000).

## Activation de l'envoi réel d'emails (Maquettes E-learning & Besoins Clients)

Sans configuration externe, la plateforme fonctionne immédiatement en **mode aperçu HTML interactif** (l'email généré est affiché directement au candidat).

Pour activer l'envoi réel en production sur Vercel, renseignez au choix dans les variables d'environnement :
- **Option 1 (recommandée sur Vercel) — Resend** : `RESEND_API_KEY` et `RESEND_FROM`.
- **Option 2 — SMTP classique (Brevo, OVH, Mailgun, etc.)** : `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASS`.

Voir `.env.example` pour le détail complet.

## Déploiement sur Vercel

1. Poussez ce dépôt sur GitHub / GitLab / Bitbucket.
2. Importez le projet sur [Vercel](https://vercel.com/new) (détection automatique Next.js).
3. Ajoutez éventuellement `RESEND_API_KEY` et `RESEND_FROM` dans *Settings → Environment Variables*.
4. Déployez : le projet compile sans configuration supplémentaire (`npm run build`).
