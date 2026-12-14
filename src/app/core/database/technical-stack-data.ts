import { ITechnology, TechnoCategory } from "../interfaces/ITechnology";

// Icônes servies depuis public/icons/tech (issues de devicon, licence MIT).
export const TECHNICAL_STACKS: ITechnology[] = [
  {
    name: 'Java',
    category: TechnoCategory.BACKEND,
    icon: { value: '/icons/tech/java.svg', type: 'url' },
    description: 'Langage robuste pour les applications d’entreprise',
  },
  {
    name: 'Quarkus',
    category: TechnoCategory.BACKEND,
    icon: { value: '/icons/tech/quarkus.svg', type: 'url' },
    description: 'Framework Java cloud-native, rapide et léger',
  },
  {
    name: 'Node.js',
    category: TechnoCategory.BACKEND,
    icon: { value: '/icons/tech/nodejs.svg', type: 'url' },
    description: 'Runtime JavaScript pour des API performantes',
  },
  {
    name: 'Laravel',
    category: TechnoCategory.BACKEND,
    icon: { value: '/icons/tech/laravel.svg', type: 'url' },
    description: 'Framework PHP pour des applications web complètes',
  },
  {
    name: 'Angular',
    category: TechnoCategory.FRONTEND,
    icon: { value: '/icons/tech/angular.svg', type: 'url' },
    description: 'Framework pour des applications web structurées',
  },
  {
    name: 'React',
    category: TechnoCategory.FRONTEND,
    icon: { value: '/icons/tech/react.svg', type: 'url' },
    description: 'Bibliothèque d’interfaces utilisateur',
  },
  {
    name: 'TypeScript',
    category: TechnoCategory.FRONTEND,
    icon: { value: '/icons/tech/typescript.svg', type: 'url' },
    description: 'JavaScript typé, plus sûr et maintenable',
  },
  {
    name: 'JavaScript',
    category: TechnoCategory.FRONTEND,
    icon: { value: '/icons/tech/javascript.svg', type: 'url' },
    description: 'Langage du web, côté client et serveur',
  },
  {
    name: 'Tailwind CSS',
    category: TechnoCategory.FRONTEND,
    icon: { value: '/icons/tech/tailwindcss.svg', type: 'url' },
    description: 'CSS utilitaire pour des interfaces rapides à construire',
  },
  {
    name: 'Flutter',
    category: TechnoCategory.MOBILE,
    icon: { value: '/icons/tech/flutter.svg', type: 'url' },
    description: 'Applications mobiles multiplateformes',
  },
  {
    name: 'Android Studio',
    category: TechnoCategory.MOBILE,
    icon: { value: '/icons/tech/androidstudio.svg', type: 'url' },
    description: 'Environnement de développement Android',
  },
  {
    name: 'PostgreSQL',
    category: TechnoCategory.DATA,
    icon: { value: '/icons/tech/postgresql.svg', type: 'url' },
    description: 'Base de données relationnelle avancée',
  },
  {
    name: 'MySQL',
    category: TechnoCategory.DATA,
    icon: { value: '/icons/tech/mysql.svg', type: 'url' },
    description: 'Base de données relationnelle',
  },
  {
    name: 'Redis',
    category: TechnoCategory.DATA,
    icon: { value: '/icons/tech/redis.svg', type: 'url' },
    description: 'Cache, files de messages et Redis Streams',
  },
  {
    name: 'BullMQ',
    category: TechnoCategory.DATA,
    description: 'Files de tâches et traitements asynchrones sur Redis',
  },
  {
    name: 'Docker',
    category: TechnoCategory.DEVOPS,
    icon: { value: '/icons/tech/docker.svg', type: 'url' },
    description: 'Conteneurisation des applications',
  },
  {
    name: 'GitHub Actions',
    category: TechnoCategory.DEVOPS,
    icon: { value: '/icons/tech/githubactions.svg', type: 'url' },
    description: 'Intégration et déploiement continus',
  },
  {
    name: 'GitLab CI/CD',
    category: TechnoCategory.DEVOPS,
    icon: { value: '/icons/tech/gitlab.svg', type: 'url' },
    description: 'Pipelines d’intégration et de déploiement',
  },
  {
    name: 'Git',
    category: TechnoCategory.TOOLS,
    icon: { value: '/icons/tech/git.svg', type: 'url' },
    description: 'Gestion de versions',
  },
  {
    name: 'GitHub',
    category: TechnoCategory.TOOLS,
    icon: { value: '/icons/tech/github.svg', type: 'url' },
    description: 'Hébergement de code et collaboration',
  },
  {
    name: 'Postman',
    category: TechnoCategory.TOOLS,
    icon: { value: '/icons/tech/postman.svg', type: 'url' },
    description: 'Conception et test d’API',
  },
  {
    name: 'Figma',
    category: TechnoCategory.TOOLS,
    icon: { value: '/icons/tech/figma.svg', type: 'url' },
    description: 'Maquettes et design d’interfaces',
  },
];
