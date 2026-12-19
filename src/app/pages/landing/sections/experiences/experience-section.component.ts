import { NgTemplateOutlet } from '@angular/common';
import { Component, computed, inject, input } from '@angular/core';
import { ProjectModalService } from '../../../../core/services/project-modal.service';
import { AnselmeAlloue } from '../../../../core/model/anselme-alloue';
import { Experience } from '../../../../core/model/experience';
import { SectionTitleComponent } from '../../../../shared/ui-kit/section-title/section-title.component';

@Component({
  selector: 'app-experience-section',
  imports: [SectionTitleComponent, NgTemplateOutlet],
  templateUrl: './experience-section.component.html',
  styleUrl: './experience-section.component.css'
})
export class ExperienceSectionComponent {
  readonly cv = input<AnselmeAlloue>();

  private readonly projectModal = inject(ProjectModalService);

  openProject(title: string): void {
    this.projectModal.open(title);
  }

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

  /** Sépare « Nom, description » en nom de projet et sous-titre ; sans virgule, tout est sous-titre. */
  projectParts(experience: Experience): { name?: string; sub: string } | null {
    const project = experience.project;
    if (!project) return null;

    const comma = project.indexOf(',');
    if (comma === -1) return { sub: project };

    const sub = project.slice(comma + 1).trim();
    return { name: project.slice(0, comma), sub: sub.charAt(0).toUpperCase() + sub.slice(1) };
  }
}
