import { IInstitution } from "../interfaces/IInstitution";
import { EDUCATION_DATA } from "./education-data";
import { formatYearRange } from "../utils/utils";

function programsOf(schoolKeyword: string): IInstitution['programs'] {
  return EDUCATION_DATA
    .filter(education => education.school.includes(schoolKeyword))
    .map(education => ({
      title: education.degree,
      period: formatYearRange(education.start_year, education.end_year),
      isCurrent: !education.end_year,
    }));
}

export const ESATIC: IInstitution = {
  name: 'ESATIC',
  fullName: 'École Supérieure Africaine des Technologies de l’Information et de la Communication',
  location: 'Treichville, Abidjan',
  image: '/images/esatic.webp',
  programs: programsOf('ESATIC'),
};

export const UNIVERSITE_COTE_D_AZUR: IInstitution = {
  name: 'Université Côte d’Azur',
  location: 'Nice, France',
  programs: programsOf('Université Côte d’Azur'),
  note: 'Partenaire de l’ESATIC pour un diplôme d’État français.',
};
