import { Component, effect, HostListener, input } from '@angular/core';
import { ProjectModalService } from '../../../../core/services/project-modal.service';
import { CommonModule } from '@angular/common';
import { AnselmeAlloue } from '../../../../core/model/anselme-alloue';
import { SectionTitleComponent } from "../../../../shared/ui-kit/section-title/section-title.component";
import { Project } from '../../../../core/model/project';
import { ProjectCategory } from '../../../../core/interfaces/IProject';
import { trigger, transition, style, animate } from '@angular/animations';
import { ProjectCardComponent } from '../../../../shared/components/project-card/project-card.component';
import { BaseService } from '../../../../core/services/base.service';

@Component({
  selector: 'app-realisation-section',
  imports: [CommonModule, SectionTitleComponent, ProjectCardComponent],
  templateUrl: './projects-section.component.html',
  styleUrl: './projects-section.component.css',
  animations: [
    trigger('fadeInOut', [
      transition(':enter', [
        style({ opacity: 0 }),
        animate('200ms ease-in', style({ opacity: 1 }))
      ]),
      transition(':leave', [
        animate('200ms ease-out', style({ opacity: 0 }))
      ])
    ]),
    trigger('slideInOut', [
      transition(':enter', [
        style({ transform: 'scale(0.95)', opacity: 0 }),
        animate('300ms cubic-bezier(0.34, 1.56, 0.64, 1)', style({ transform: 'scale(1)', opacity: 1 }))
      ]),
      transition(':leave', [
        animate('200ms ease-out', style({ transform: 'scale(0.95)', opacity: 0 }))
      ])
    ])
  ]
})
export class RealisationSectionComponent {
  readonly cv = input<AnselmeAlloue>();

  static readonly ALL_CATEGORIES = 'Tous';

  selectedProjectForModal: Project | null = null;
  activeScreenshot = 0;
  lightboxOpen = false;
  selectedCategory: string = RealisationSectionComponent.ALL_CATEGORIES;

  projectCategories: string[] = [
    RealisationSectionComponent.ALL_CATEGORIES,
    ...Object.values(ProjectCategory)
  ];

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
    this.selectedProjectForModal = project;
    this.activeScreenshot = 0;
    this.lightboxOpen = false;
    // Empêcher le scroll du body quand le modal est ouvert
    document.body.style.overflow = 'hidden';
  }

  closeProjectModal(): void {
    if (!this.selectedProjectForModal) {
      return;
    }
    this.selectedProjectForModal = null;
    this.lightboxOpen = false;
    document.body.style.overflow = 'auto';
  }

  /** Échap ferme d'abord la capture agrandie, puis la fiche. */
  @HostListener('document:keydown.escape')
  onEscape(): void {
    if (this.lightboxOpen) {
      this.closeLightbox();
    } else {
      this.closeProjectModal();
    }
  }

  @HostListener('document:keydown.arrowleft')
  onArrowLeft(): void {
    this.onArrow(-1);
  }

  @HostListener('document:keydown.arrowright')
  onArrowRight(): void {
    this.onArrow(1);
  }

  private onArrow(delta: number): void {
    if (!this.selectedProjectForModal) return;

    if (this.lightboxOpen) {
      this.stepScreenshot(delta);
    } else {
      this.navigateProject(delta);
    }
  }

  /** Les projets dans l'ordre de la page : phares, puis autres. */
  get orderedProjects(): Project[] {
    return [...this.featuredProjects, ...this.nonFeaturedProjects];
  }

  get selectedPosition(): number {
    return this.orderedProjects.findIndex(project => project === this.selectedProjectForModal);
  }

  navigateProject(delta: number): void {
    const projects = this.orderedProjects;
    if (!this.selectedProjectForModal || projects.length < 2) return;

    const next = (this.selectedPosition + delta + projects.length) % projects.length;
    this.openProjectModal(projects[next]);
    document.querySelector('.sheet-body')?.scrollTo({ top: 0 });
  }

  hasScreenshots(project: Project): boolean {
    return (project.screenshots?.length ?? 0) > 0;
  }

  captionFor(project: Project, index: number): string {
    return project.screenshotCaptions?.[index] ?? '';
  }

  openLightbox(index: number): void {
    this.activeScreenshot = index;
    this.lightboxOpen = true;
  }

  closeLightbox(): void {
    this.lightboxOpen = false;
  }

  stepScreenshot(delta: number): void {
    const count = this.selectedProjectForModal?.screenshots?.length ?? 0;
    if (count < 2) return;
    this.activeScreenshot = (this.activeScreenshot + delta + count) % count;
  }

  getProjectCategory(project: Project): string {
    return project.category || ProjectCategory.WEB_APPLICATION;
  }

  getProjectTechnologies(project: Project): string[] {
    return project.tags ?? [];
  }

  getProjectDateRange(project: Project): string | null {
    if (!project.start_date && !project.end_date) {
      return null;
    }

    const formatDate = (date: Date | undefined): string => {
      if (!date) return '';
      return new Intl.DateTimeFormat('fr-FR', { 
        month: 'long', 
        year: 'numeric' 
      }).format(new Date(date));
    };

    const startFormatted = formatDate(project.start_date);
    const endFormatted = formatDate(project.end_date);

    if (startFormatted && endFormatted) {
      return `${startFormatted} - ${endFormatted}`;
    } else if (startFormatted) {
      return `Depuis ${startFormatted}`;
    } else if (endFormatted) {
      return `Jusqu'en ${endFormatted}`;
    }

    return null;
  }

  getUri(url:string){
    return this.baseService.getLink(url);
  }

  isStackDetailsAllowed(techTags: string[]): boolean {
    // Vérifier si les tags techniques contiennent des éléments spécifiques
    return !techTags.includes('⛔');
  }
}