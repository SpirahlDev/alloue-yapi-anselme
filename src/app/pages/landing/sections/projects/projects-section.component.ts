import { Component, effect, input } from '@angular/core';
import { ProjectModalService } from '../../../../core/services/project-modal.service';
import { CommonModule } from '@angular/common';
import { AnselmeAlloue } from '../../../../core/model/anselme-alloue';
import { SectionTitleComponent } from "../../../../shared/ui-kit/section-title/section-title.component";
import { Project } from '../../../../core/model/project';
import { ProjectCategory } from '../../../../core/interfaces/IProject';
import { ProjectCardComponent } from '../../../../shared/components/project-card/project-card.component';
import { BaseService } from '../../../../core/services/base.service';
import { formatProjectDateRange } from '../../../../core/utils/utils';
import { ProjectSheetComponent } from './project-sheet/project-sheet.component';

@Component({
  selector: 'app-realisation-section',
  imports: [CommonModule, SectionTitleComponent, ProjectCardComponent, ProjectSheetComponent],
  templateUrl: './projects-section.component.html',
  styleUrl: './projects-section.component.css'
})
export class RealisationSectionComponent {
  readonly cv = input<AnselmeAlloue>();

  static readonly ALL_CATEGORIES = 'Tous';

  selectedProjectForModal: Project | null = null;
  /** Projets parcourus depuis la fiche. Figé à l'ouverture pour garder une référence stable. */
  sheetProjects: Project[] = [];
  selectedCategory: string = RealisationSectionComponent.ALL_CATEGORIES;

  /** « Tous » et les catégories qui ont au moins un projet à afficher. */
  get projectCategories(): string[] {
    return [
      RealisationSectionComponent.ALL_CATEGORIES,
      ...Object.values(ProjectCategory).filter(category => this.countForCategory(category) > 0)
    ];
  }

  constructor(private baseService:BaseService, private projectModal: ProjectModalService){
    effect(() => {
      const title = this.projectModal.requestedTitle();
      if (!title) return;

      const project = this.projectList.find(candidate => candidate.title === title);
      if (project) this.openProjectModal(project);
      this.projectModal.requestedTitle.set(null);
    });
  }

  get projectList(): Project[] {
    return [...(this.cv()?.projects || [])].sort(
      (a, b) => new Date(b.start_date ?? 0).getTime() - new Date(a.start_date ?? 0).getTime()
    );
  }

  get featuredProjects(): Project[] {
    return this.projectList.filter(project => project.featured);
  }

  private get nonFeaturedProjects(): Project[] {
    return this.projectList.filter(project => !project.featured);
  }

  get otherProjects(): Project[] {
    if (this.selectedCategory === RealisationSectionComponent.ALL_CATEGORIES) {
      return this.nonFeaturedProjects;
    }
    return this.nonFeaturedProjects.filter(project => project.category === this.selectedCategory);
  }

  countForCategory(category: string): number {
    if (category === RealisationSectionComponent.ALL_CATEGORIES) {
      return this.nonFeaturedProjects.length;
    }
    return this.nonFeaturedProjects.filter(project => project.category === category).length;
  }

  openProjectModal(project: Project): void {
    this.sheetProjects = this.orderedProjects;
    this.selectedProjectForModal = project;
  }

  closeProjectModal(): void {
    this.selectedProjectForModal = null;
  }

  /** Les projets dans l'ordre de la page : phares, puis autres. */
  get orderedProjects(): Project[] {
    return [...this.featuredProjects, ...this.nonFeaturedProjects];
  }

  getProjectDateRange(project: Project): string | null {
    return formatProjectDateRange(project);
  }

  getUri(url:string){
    return this.baseService.getLink(url);
  }
}
