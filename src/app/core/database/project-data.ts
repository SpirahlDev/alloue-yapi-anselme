import { IProject, ProjectCategory } from "../interfaces/IProject";

// Trié du plus récent au plus ancien. `featured` = affiché dans "Projets phares".
export const PROJECTS_DATA: IProject[] = [
  {
    title: 'AVISQO',
    placeholder: 'Collecte d’avis par QR code et pilotage de la satisfaction pour les réseaux multi-sites',
    description:
      `AVISQO aide les organisations à recueillir les retours de leurs clients directement sur le terrain, sans imposer la création d’un compte. Un QR code mène à un formulaire adapté au contexte : satisfaction, vote, sondage ou signalement. Les équipes suivent ensuite les réponses, les indicateurs et les alertes depuis un espace de pilotage conçu pour les organisations à plusieurs sites.
       J’ai contribué à la conception et au développement d’une plateforme SaaS multi-tenant couvrant la création de formulaires, leur diffusion par QR code, l’analyse des réponses et la production de rapports. Le backend Node.js et PostgreSQL s’appuie sur Redis et BullMQ pour traiter en arrière-plan les exports, rapports, notifications et analyses assistées par IA. Je participe aussi à la gestion de l’infrastructure et au DevOps des projets ONIRIS, du déploiement à l’exploitation des services.`,
    category: ProjectCategory.WEB_APPLICATION,
    role: 'Ingénieur logiciel & DevOps',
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
    placeholder: 'Une plateforme de tournois sportifs, du pilotage de la compétition au suivi des matchs',
    description:
      `1erscore accompagne les organisateurs de tournois amateurs et semi-professionnels de la préparation à la compétition : inscriptions des équipes, calendrier, gestion des matchs et diffusion des résultats. Les fans peuvent consulter les rencontres, les scores et les classements, tandis que les équipes disposent de leurs propres espaces de gestion.
       J’assure la direction technique du projet et contribue principalement au développement backend. J’ai conçu une architecture modulaire autour de Java 21 et Quarkus, avec PostgreSQL pour les données métier et Redis Streams pour la circulation des événements liés au temps réel. Je prends également en charge l’infrastructure et le DevOps : déploiement des services, gestion des serveurs et automatisation des opérations.
       La plateforme s’appuie sur plusieurs interfaces web et mobile destinées aux organisateurs, aux équipes et au public.`,
    category: ProjectCategory.WEB_APPLICATION,
    role: 'Responsable technique du projet & développeur backend',
    company: 'Projet personnel',
    featured: true,
    start_date: new Date('2025-06-01'),
    link: 'https://1erscore.com/manager',
    screenshots: ['/assets/projects/1erscore/1erscore.webp'],
    tags: ['Quarkus', 'Angular', 'Flutter', 'Redis Streams', 'WebSocket', 'Microservices'],
  },
  {
    title: 'Secure File Transfert',
    placeholder: 'Transfert interentreprises de fichiers avec chiffrement PGP et gestion des clés',
    description:
      `Ce projet vise à protéger les échanges de fichiers sensibles entre entreprises grâce au chiffrement PGP avant leur transfert vers des serveurs SFTP. Le chiffrement est effectué dans le navigateur avec la clé publique du destinataire.
       J’ai développé le parcours frontend Angular et intégré OpenPGP.js dans un Web Worker pour chiffrer les fichiers sans bloquer l’interface. J’ai également conçu l’architecture backend de la plateforme, notamment autour de la gestion des paires de clés et de la configuration des serveurs de transfert depuis l’application. Le périmètre documenté comprend le frontend de chiffrement, sa première modélisation des données et son déploiement sous Nginx.`,
    category: ProjectCategory.WEB_APPLICATION,
    role: 'Développeur full stack & concepteur de l’architecture backend',
    company: 'Ivoire Cartes Systèmes',
    featured: true,
    start_date: new Date('2025-03-01'),
    end_date: new Date('2025-08-31'),
    link: '',
    screenshots: [
      '/assets/projects/file-transfer/screen-1.webp',
      '/assets/projects/file-transfer/screen-2.webp'
    ],
    tags: ['Angular', 'OpenPGP.js', 'Web Worker', 'Architecture backend', 'Gestion des clés', 'SFTP', 'Sécurité'],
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
