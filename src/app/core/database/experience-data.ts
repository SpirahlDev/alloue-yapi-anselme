import { IExperience } from "../interfaces/IExperience";

// Trié du plus récent au plus ancien.
export const EXPERIENCES_DATA: IExperience[] = [
  {
    role: 'Ingénieur logiciel',
    company: 'ONIRIS',
    project: 'AVISQO, plateforme SaaS d’analyse de la satisfaction client',
    projectTitle: 'AVISQO',
    location: 'Treichville, Abidjan',
    start_date: new Date('2026-04-01'),
    missions: [
      'Conception et développement d’AVISQO, une plateforme SaaS de mesure de la satisfaction client et de collecte d’avis (QR Codes, formulaires dynamiques, votes sécurisés).',
      'Tableaux de bord analytiques en temps réel pour les entreprises et réseaux multi-sites d’Afrique de l’Ouest francophone.',
    ],
    tags: ['Node.js', 'PostgreSQL', 'Redis', 'BullMQ', 'React', 'OpenRouter'],
  },
  {
    role: 'Développeur full stack',
    company: 'Ivoire Cartes Systèmes',
    project: 'Plateforme de transfert de fichiers interentreprises',
    projectTitle: 'Plateforme sécurisée de transfert de fichiers interentreprises',
    location: 'Cocody 2 Plateaux Vallon, Abidjan',
    start_date: new Date('2025-03-01'),
    end_date: new Date('2025-08-31'),
    missions: [
      'Plateforme web sécurisée automatisant les transferts de fichiers critiques vers des serveurs SFTP.',
      'Chiffrement de bout en bout basé sur PGP et gestion des clés asymétriques, pour la confidentialité, l’intégrité et la conformité RGPD.',
    ],
    tags: ['Node.js', 'PostgreSQL', 'PGP', 'SFTP', 'Angular'],
  },
  {
    role: 'Développeur full stack',
    company: 'Voodoo Group',
    project: 'Lifemag, plateforme de diffusion de contenus numériques',
    projectTitle: 'Lifemag',
    location: 'Cocody Riviera 2, Abidjan',
    start_date: new Date('2024-12-01'),
    end_date: new Date('2025-02-28'),
    missions: [
      'Plateforme web de diffusion de magazines et de contenus numériques.',
      'Back-office d’administration complet : publications, utilisateurs, rôles et permissions, pour sécuriser l’accès au contenu.',
    ],
    tags: ['Laravel', 'MySQL', 'Angular'],
    link: 'https://lifemag.ci',
  },
  {
    role: 'Développeur full stack',
    company: 'Cryptoneo',
    project: 'eContract et authentification de signatures électroniques',
    projectTitle: 'eContract',
    location: 'Cocody Angré, Abidjan',
    start_date: new Date('2024-05-01'),
    end_date: new Date('2024-08-31'),
    missions: [
      'eContract : solution centralisant l’accès des clients et partenaires à leurs contrats électroniques, conforme aux exigences réglementaires.',
      'Interface d’authentification de signatures : résultats techniques de vérification rendus clairs pour des utilisateurs non techniques.',
    ],
    tags: ['Quarkus', 'Angular'],
    link: 'https://digidoc-auth.cryptoneoplatforms.com',
  },
];
