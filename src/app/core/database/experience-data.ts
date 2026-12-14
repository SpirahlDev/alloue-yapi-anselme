import { IExperience } from "../interfaces/IExperience";

// Trié du plus récent au plus ancien.
export const EXPERIENCES_DATA: IExperience[] = [
  {
    role: 'Développeur Full Stack',
    company: 'Plateforme de transfert de fichiers interentreprises',
    location: 'Cocody 2 Plateaux Vallon, Abidjan',
    start_date: new Date('2025-03-01'),
    end_date: new Date('2025-08-31'),
    missions: [
      'Implémentation d’un chiffrement de bout en bout côté client basé sur PGP, garantissant la confidentialité des données et la conformité RGPD.',
      'Automatisation des transferts vers des serveurs SFTP, avec gestion des clés asymétriques et sécurisation des échanges.',
    ],
    tags: ['Angular', 'Node.js', 'Express', 'OpenPGP.js', 'SFTP'],
  },
  {
    role: 'Développeur Full Stack',
    company: 'Voodoo Group (Lifemag)',
    location: 'Cocody Riviera 2, Abidjan',
    start_date: new Date('2024-12-01'),
    end_date: new Date('2025-02-28'),
    missions: [
      'Conception d’une architecture sécurisée de diffusion de contenus numériques.',
      'Développement d’un back-office de gestion des publications, des utilisateurs et des rôles avec contrôle d’accès.',
    ],
    tags: ['Laravel', 'Angular', 'MySQL'],
    link: 'https://lifemag.ci',
  },
  {
    role: 'Responsable Frontend & Intégration',
    company: 'Monbarra',
    location: 'Cocody, Abidjan',
    start_date: new Date('2024-10-01'),
    end_date: new Date('2024-12-31'),
    missions: [
      'Développement des interfaces utilisateur à partir des maquettes UI/UX.',
      'Conception de formulaires interactifs pour la collecte et la structuration des données de CV.',
    ],
    tags: ['Angular', 'Quarkus', 'MySQL'],
  },
  {
    role: 'Développeur Full Stack',
    company: 'Cryptoneo',
    location: 'Cocody Angré, Abidjan',
    start_date: new Date('2024-05-01'),
    end_date: new Date('2024-08-31'),
    missions: [
      'Plateforme d’authentification de signatures électroniques : conception de l’interface et de l’UX pour rendre les résultats d’analyse accessibles aux utilisateurs non techniques.',
      'Solution de gestion de contrats électroniques : accès transparent des clients à leurs contrats, avec protocoles de vérification garantissant intégrité et confidentialité.',
    ],
  },
];
