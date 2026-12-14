import { Component, computed, input } from '@angular/core';
import { AnselmeAlloue } from '../../../../core/model/anselme-alloue';
import { Experience } from '../../../../core/model/experience';
import { SectionTitleComponent } from '../../../../shared/ui-kit/section-title/section-title.component';

@Component({
  selector: 'app-experience-section',
  imports: [SectionTitleComponent],
  templateUrl: './experience-section.component.html',
  styleUrl: './experience-section.component.css'
})
export class ExperienceSectionComponent {
  readonly cv = input<AnselmeAlloue>();

  readonly experiences = computed<Experience[]>(() =>
    [...(this.cv()?.experiences ?? [])].sort(
      (a, b) => new Date(b.start_date).getTime() - new Date(a.start_date).getTime()
    )
  );

  getDateRange(experience: Experience): string {
    const format = (date: Date) =>
      new Intl.DateTimeFormat('fr-FR', { month: 'short', year: 'numeric' }).format(new Date(date));

    const start = format(experience.start_date);
    return experience.end_date ? `${start} - ${format(experience.end_date)}` : `Depuis ${start}`;
  }
}
