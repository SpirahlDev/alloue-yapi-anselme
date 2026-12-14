import { Component, input } from '@angular/core';
import { AnselmeAlloue } from '../../../../core/model/anselme-alloue';
import { IEducation } from '../../../../core/interfaces/IEducation';
import { SectionTitleComponent } from '../../../../shared/ui-kit/section-title/section-title.component';

@Component({
  selector: 'app-education-section',
  imports: [SectionTitleComponent],
  templateUrl: './education-section.component.html',
})
export class EducationSectionComponent {
  readonly cv = input<AnselmeAlloue>();

  getPeriod(education: IEducation): string {
    return education.end_year
      ? `${education.start_year} - ${education.end_year}`
      : `Depuis ${education.start_year}`;
  }
}
