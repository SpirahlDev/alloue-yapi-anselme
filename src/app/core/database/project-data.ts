import { IProject, ProjectCategory } from "../interfaces/IProject";

// Trié du plus récent au plus ancien. `featured` = affiché dans "Projets phares".
export const PROJECTS_DATA: IProject[] = [
  {
    title: 'AVISQO',
    placeholder: 'Plateforme SaaS de mesure de la satisfaction client et de collecte d’avis',
    description:
      `AVISQO est une plateforme SaaS de mesure de la satisfaction client et de collecte d’avis, destinée aux entreprises et réseaux multi-sites d’Afrique de l’Ouest francophone.
       Les avis sont collectés via QR Codes, formulaires dynamiques et votes sécurisés, puis restitués dans des tableaux de bord analytiques en temps réel : Smart Score, note moyenne, NPS, CSAT, CES et FCR, avec leur évolution par jour, semaine, mois ou année.
       Chaque réponse se consulte en détail, accompagnée d’un résumé généré par IA, et les coordonnées de rappel laissées par les clients sont centralisées pour pouvoir les recontacter.`,
    category: ProjectCategory.WEB_APPLICATION,
    role: 'Ingénieur logiciel',
    company: 'ONIRIS',
    featured: true,
    start_date: new Date('2026-04-01'),
    link: '',
    screenshots: [
      '/assets/projects/avisqo/avisqo-tableau-de-bord.webp',
      '/assets/projects/avisqo/avisqo-performance.webp',
      '/assets/projects/avisqo/avisqo-detail-reponse.webp',
      '/assets/projects/avisqo/avisqo-reponses-recentes.webp',
    ],
    screenshotCaptions: [
      'Tableau de bord : Smart Score, note moyenne, NPS, CSAT et indicateurs d’engagement',
      'Performance globale : évolution d’un indicateur par jour, semaine, mois ou année',
      'Détail d’une réponse : résumé généré par IA et réponses question par question',
      'Réponses récentes : note, NPS, canal, durée et statut de chaque réponse',
    ],
    tags: ['Node.js', 'PostgreSQL', 'Redis', 'BullMQ', 'React', 'OpenRouter'],
  },
  {
    title: '1erscore',
    placeholder: 'Plateforme de gestion de tournois sportifs avec suivi en temps réel',
    description:
      `1erscore est une plateforme de gestion de tournois qui rend les compétitions sportives plus accessibles et professionnelles.
       Les organisateurs disposent d’outils de gestion complets, les fans suivent les matchs en temps réel et les participants gagnent en visibilité.
       Architecture microservices, avec des services temps réel basés sur WebSocket et Redis Streams.`,
    category: ProjectCategory.WEB_APPLICATION,
    role: 'Développeur backend & architecte logiciel',
    company: 'Projet personnel',
    featured: true,
    start_date: new Date('2025-06-01'),
    link: 'https://1erscore.com/manager',
    screenshots: ['/assets/projects/1erscore/1erscore.webp'],
    tags: ['Quarkus', 'Angular', 'Flutter', 'Redis Streams', 'WebSocket', 'Microservices'],
  },
  {
    title: 'Plateforme sécurisée de transfert de fichiers interentreprises',
    placeholder: 'Transfert de fichiers critiques avec chiffrement PGP de bout en bout et envoi SFTP',
    description:
      `Plateforme web sécurisée automatisant les transferts de fichiers critiques vers des serveurs SFTP.
       Le chiffrement de bout en bout basé sur PGP est réalisé côté client, chaque utilisateur disposant de sa propre paire de clés.
       La gestion des clés asymétriques garantit la confidentialité, l’intégrité des échanges et la conformité au RGPD.`,
    category: ProjectCategory.WEB_APPLICATION,
    role: 'Développeur full stack',
    company: 'Ivoire Cartes Systèmes',
    featured: true,
    start_date: new Date('2025-03-01'),
    end_date: new Date('2025-08-31'),
    link: '',
    screenshots: [
      '/assets/projects/file-transfer/screen-1.webp',
      '/assets/projects/file-transfer/screen-2.webp'
    ],
    tags: ['Node.js', 'PostgreSQL', 'OpenPGP.js', 'SFTP', 'Angular', 'Web Worker'],
  },
  {
    title: 'REX Hotel - Gestion de réservation',
    placeholder: 'Système de réservation et de gestion pour un hôtel 4 étoiles',
    description:
      `Développé pour le REX HOTEL, établissement 4 étoiles à Yamoussoukro, ce système permet la réservation en ligne avec calendrier de disponibilités, tarification dynamique et paiement sécurisé.
       Pour le personnel, un tableau de bord centralise les opérations : check-in/check-out, facturation et gestion des services de l’hôtel (bar, restauration).`,
    category: ProjectCategory.WEB_APPLICATION,
    role: 'Développeur full stack',
    company: 'REX Hotel',
    start_date: new Date('2025-05-01'),
    end_date: new Date('2025-06-28'),
    link: '',
    screenshots: ['/assets/projects/rexhotel/screen-1.webp'],
    tags: ['Laravel', 'Angular', 'MySQL', 'REST API'],
  },
  {
    title: 'AbidjanActu',
    placeholder: 'Site d’actualités locales avec CMS, modération et tableau de bord analytique',
    description:
      `AbidjanActu est un site d’actualités conçu pour diffuser efficacement l’information en Côte d’Ivoire.
       Il intègre un CMS complet pour la gestion des articles, des catégories et des commentaires, avec modération et optimisation SEO.
       Un espace administrateur permet de gérer les publicités et de suivre les performances via un tableau de bord analytique.`,
    category: ProjectCategory.WEB_APPLICATION,
    role: 'Développeur full stack',
    company: 'AbidjanActu',
    start_date: new Date('2025-04-01'),
    end_date: new Date('2025-06-30'),
    link: 'https://www.abidjanactu.ci',
    screenshots: [
      '/assets/projects/abidjan-actu/screen-1.webp',
      '/assets/projects/abidjan-actu/screen-2.webp'
    ],
    tags: ['Laravel', 'Tailwind CSS', 'MySQL', 'CMS', 'SEO'],
  },
  {
    title: 'Lifemag',
    placeholder: 'Plateforme de diffusion de magazines et de contenus numériques',
    description:
      `Développée pour Voodoo Group, Lifemag est une plateforme web de diffusion de contenus numériques : les éditeurs publient leurs magazines, les lecteurs les consultent en ligne.
       Un back-office complet gère les publications, les utilisateurs, les rôles et les permissions, afin de sécuriser l’accès au contenu (PDF, couvertures) et de fluidifier la publication.`,
    category: ProjectCategory.WEB_APPLICATION,
    role: 'Développeur full stack',
    company: 'Voodoo Group',
    start_date: new Date('2024-12-01'),
    end_date: new Date('2025-02-28'),
    link: 'https://lifemag.ci',
    screenshots: [
      '/assets/projects/lifemag/lifemag-screen-1.webp',
      '/assets/projects/lifemag/lifemag-screen-2.webp',
    ],
    tags: ['Laravel', 'Angular', 'MySQL', 'REST API'],
  },
  {
    title: 'Monbarra',
    placeholder: 'Plateforme de recrutement et de matching candidats / recruteurs',
    description:
      `Monbarra est une plateforme de recrutement et de matching entre candidats et recruteurs.
       J’ai conçu et développé les interfaces utilisateur à partir des maquettes UI/UX, dont les formulaires interactifs de collecte et de validation des données de CV, pour fiabiliser le processus de candidature de bout en bout.`,
    category: ProjectCategory.WEB_APPLICATION,
    role: 'Responsable frontend & intégration',
    company: 'Monbarra',
    start_date: new Date('2024-10-01'),
    end_date: new Date('2024-12-31'),
    screenshots: [
      '/assets/projects/monbarra/screen-1.webp',
      '/assets/projects/monbarra/screen-2.webp',
      '/assets/projects/monbarra/screen-3.webp',
    ],
    tags: ['Angular', 'Quarkus', 'MySQL', 'SSE'],
  },
  {
    title: 'ZoCash',
    placeholder: 'Application mobile de gestion de livraisons pour livreurs',
    description:
      `Application mobile destinée aux livreurs : inscription simplifiée, gestion de profil, suivi en temps réel des livraisons sur carte interactive, historique des courses et des paiements.
       J’ai principalement assuré la conception de l’expérience utilisateur et des interfaces.`,
    category: ProjectCategory.MOBILE_APP,
    role: 'UI/UX designer & développeur mobile',
    start_date: new Date('2024-08-01'),
    end_date: new Date('2024-09-15'),
    link: '',
    screenshots: [
      '/assets/projects/zoCash/screen-1.webp',
      '/assets/projects/zoCash/screen-2.webp',
    ],
    tags: ['Figma', 'Flutter', 'UI/UX Design'],
  },
  {
    title: 'eContract',
    placeholder: 'Solution de gestion de contrats signés électroniquement',
    description:
      `eContract centralise l’accès aux contrats signés électroniquement pour les clients et partenaires des plateformes de signature de Cryptoneo (B2B et B2C).
       La solution renforce la transparence des échanges et la conformité aux exigences réglementaires, avec des protocoles de vérification qui garantissent l’intégrité et la confidentialité des données.`,
    category: ProjectCategory.WEB_APPLICATION,
    role: 'Développeur full stack',
    company: 'Cryptoneo',
    start_date: new Date('2024-06-01'),
    end_date: new Date('2024-08-31'),
    link: '',
    screenshots: ['/assets/projects/contract/screen-1.webp'],
    tags: ['Quarkus', 'Angular'],
  },
  {
    title: 'Authentification de signatures électroniques',
    placeholder: 'Vérification de la validité des signatures électroniques de documents',
    description:
      `Développée pour une autorité de certification, cette interface facilite l’analyse des signatures électroniques présentes dans des documents.
       Elle transforme les résultats techniques de vérification en informations claires, pour que les utilisateurs non techniques décident rapidement de la validité de leurs documents.`,
    category: ProjectCategory.WEB_APPLICATION,
    role: 'Développeur frontend',
    company: 'Cryptoneo',
    start_date: new Date('2024-05-01'),
    end_date: new Date('2024-06-30'),
    link: 'https://digidoc-auth.cryptoneoplatforms.com',
    screenshots: ['/assets/projects/contract/screen-2.webp'],
    tags: ['Angular'],
  },
];
