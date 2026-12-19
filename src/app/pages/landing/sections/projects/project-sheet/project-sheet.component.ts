import { animate, style, transition, trigger } from '@angular/animations';
import { Component, DestroyRef, ElementRef, HostListener, computed, effect, inject, input, output, untracked, viewChild } from '@angular/core';
import { ProjectCategory } from '../../../../../core/interfaces/IProject';
import { Project } from '../../../../../core/model/project';
import { BaseService } from '../../../../../core/services/base.service';
import { formatProjectDateRange } from '../../../../../core/utils/utils';

/** Fiche détaillée d'un projet : texte, technologies, galerie de captures et navigation entre projets. */
@Component({
  selector: 'app-project-sheet',
  templateUrl: './project-sheet.component.html',
  styleUrl: './project-sheet.component.css',
  animations: [
    trigger('fadeInOut', [
      transition(':enter', [
        style({ opacity: 0 }),
        animate('200ms ease-in', style({ opacity: 1 }))
      ])
    ]),
    trigger('slideInOut', [
      transition(':enter', [
        style({ transform: 'scale(0.95)', opacity: 0 }),
        animate('300ms cubic-bezier(0.34, 1.56, 0.64, 1)', style({ transform: 'scale(1)', opacity: 1 }))
      ])
    ])
  ]
})
export class ProjectSheetComponent {
  /** Projet affiché. */
  readonly current = input.required<Project>();
  /** Projets parcourus par les flèches, dans l'ordre de la page. */
  readonly projects = input.required<Project[]>();

  readonly closed = output<void>();
  readonly projectChange = output<Project>();

  activeScreenshot = 0;
  lightboxOpen = false;

  readonly position = computed(() => this.projects().indexOf(this.current()));

  private readonly baseService = inject(BaseService);
  private readonly body = viewChild<ElementRef<HTMLElement>>('sheetBody');

  constructor() {
    // Le fond de la page ne défile pas tant que la fiche est ouverte
    document.body.style.overflow = 'hidden';
    inject(DestroyRef).onDestroy(() => (document.body.style.overflow = 'auto'));

    // Un autre projet repart de sa première capture, en haut de page
    effect(() => {
      this.current();
      untracked(() => {
        this.activeScreenshot = 0;
        this.lightboxOpen = false;
        this.body()?.nativeElement.scrollTo({ top: 0 });
      });
    });
  }

  /** Échap ferme d'abord la capture agrandie, puis la fiche. */
  @HostListener('document:keydown.escape')
  onEscape(): void {
    if (this.lightboxOpen) {
      this.closeLightbox();
    } else {
      this.closed.emit();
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
    if (this.lightboxOpen) {
      this.stepScreenshot(delta);
    } else {
      this.navigateProject(delta);
    }
  }

  navigateProject(delta: number): void {
    const projects = this.projects();
    if (projects.length < 2) return;

    this.projectChange.emit(projects[(this.position() + delta + projects.length) % projects.length]);
  }

  /** Une ligne de la description saisie = un paragraphe. */
  paragraphsOf(description: string): string[] {
    return description.split('\n').map(line => line.trim()).filter(line => line.length > 0);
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
    const count = this.current().screenshots?.length ?? 0;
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
    return formatProjectDateRange(project);
  }

  getUri(url: string): string {
    return this.baseService.getLink(url);
  }

  /** Les technologies d'un projet confidentiel sont marquées par ⛔ dans les données. */
  isStackDetailsAllowed(techTags: string[]): boolean {
    return !techTags.includes('⛔');
  }
}
