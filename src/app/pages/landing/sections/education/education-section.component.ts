import { Component, input } from '@angular/core';
import { AnselmeAlloue } from '../../../../core/model/anselme-alloue';
import { IEducation } from '../../../../core/interfaces/IEducation';
import { formatYearRange } from '../../../../core/utils/utils';
import { SectionTitleComponent } from '../../../../shared/ui-kit/section-title/section-title.component';

@Component({
  selector: 'app-education-section',
  imports: [SectionTitleComponent],
  templateUrl: './education-section.component.html',
})
export class EducationSectionComponent {
  readonly cv = input<AnselmeAlloue>();

  getPeriod(education: IEducation): string {
    return formatYearRange(education.start_year, education.end_year);
  }
}
