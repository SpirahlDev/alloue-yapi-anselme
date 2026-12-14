import { IExperience } from '../interfaces/IExperience';
import { IEducation } from '../interfaces/IEducation';
import { IProject } from '../interfaces/IProject';
import { ITechnology} from '../interfaces/ITechnology';
import { Person } from './person';
import { PROJECTS_DATA } from '../database/project-data';
import { TECHNICAL_STACKS } from '../database/technical-stack-data';
import { EXPERIENCES_DATA } from '../database/experience-data';
import { EDUCATION_DATA } from '../database/education-data';

export class AnselmeAlloue extends Person {
  protected override technoRawData: ITechnology[] = TECHNICAL_STACKS;
  protected override projectRawData: IProject[] = PROJECTS_DATA;
  protected override experienceRawData: IExperience[] = EXPERIENCES_DATA;

  readonly fullName = 'Yapi Anselme Emmanuel Alloué';
  readonly title = 'Ingénieur Logiciel';
  readonly tagline = 'Je conçois des solutions logicielles qui transforment des besoins complexes en expériences utilisateur claires, accessibles et performantes.';
  readonly status = 'Ingénieur logiciel chez ONIRIS · Master à l’ESATIC';
  readonly email = 'anselmealloue@gmail.com';
  readonly cvPath = '/assets/cv/CV-ALLOUE_YAPI-INGENIEUR-LOGICIEL-11_2026.pdf';

  education: IEducation[] = EDUCATION_DATA;

  languages = [
    { name: 'Français', level: 'Courant' },
    { name: 'Anglais', level: 'Intermédiaire (B1)' },
  ];

  socialLinks={
    github:"https://github.com/SpirahlDev",
    linkedin:"https://www.linkedin.com/in/alloue-yapi-anselme"
  };

  constructor() {
    super();
    this.localisation = "Abidjan, Côte d'Ivoire";
    this.birthDate = new Date('2004-05-07');
    this.phone = '+225 07 69 43 59 66';

    // Initialisation des données après que les propriétés privées soient définies
    this.loadSkills();
    this.loadTechnologies();
    this.loadProject();
    this.loadExperiences();
  }

  get phoneHref(): string {
    return `tel:${(this.phone ?? '').replace(/\s+/g, '')}`;
  }

  loadSkills() {
    this.skills = [
      'Architecture logicielle',
      'API REST & systèmes événementiels',
      'CI/CD & automatisation des déploiements',
      'Développement web & mobile',
      'UI/UX Design',
    ];
  }
}
