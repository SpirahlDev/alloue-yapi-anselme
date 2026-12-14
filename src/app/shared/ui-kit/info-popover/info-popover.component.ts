import { Component, effect, ElementRef, HostListener, inject, input, signal, viewChild } from '@angular/core';
import { IInstitution } from '../../../core/interfaces/IInstitution';
import { BaseService } from '../../../core/services/base.service';

const VIEWPORT_MARGIN = 16;
const TRIGGER_GAP = 8;
const CLOSE_DELAY_MS = 150;

/** Mot du texte qui ouvre une carte de présentation : survol à la souris, clic ou toucher, clavier. */
@Component({
  selector: 'app-info-popover',
  templateUrl: './info-popover.component.html',
  styleUrl: './info-popover.component.css',
})
export class InfoPopoverComponent {
  readonly institution = input.required<IInstitution>();

  protected readonly isOpen = signal(false);
  protected readonly top = signal(0);
  protected readonly left = signal(0);
  protected readonly isPlaced = signal(false);

  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);
  private readonly baseService = inject(BaseService);
  private readonly trigger = viewChild.required<ElementRef<HTMLButtonElement>>('trigger');
  private readonly panel = viewChild<ElementRef<HTMLElement>>('panel');
  private closeTimer?: ReturnType<typeof setTimeout>;

  constructor() {
    // Le panneau n'existe qu'après le rendu : on le place dès qu'il apparaît
    effect(() => {
      if (this.isOpen() && this.panel()) this.place();
    });
  }

  protected getUri(url: string) {
    return this.baseService.getLink(url);
  }

  protected toggle() {
    this.isOpen() ? this.close() : this.open();
  }

  protected onPointerEnter(event: PointerEvent) {
    if (event.pointerType === 'mouse') this.open();
  }

  protected onPointerLeave(event: PointerEvent) {
    if (event.pointerType === 'mouse') this.scheduleClose();
  }

  protected cancelClose() {
    clearTimeout(this.closeTimer);
  }

  protected scheduleClose() {
    this.cancelClose();
    this.closeTimer = setTimeout(() => this.close(), CLOSE_DELAY_MS);
  }

  private open() {
    this.cancelClose();
    this.isOpen.set(true);
  }

  private close() {
    this.cancelClose();
    this.isOpen.set(false);
    this.isPlaced.set(false);
  }

  private place() {
    const panel = this.panel()?.nativeElement;
    if (!panel) return;

    // Un mot coupé sur deux lignes a plusieurs rectangles : on s'ancre sur le premier
    const rects = this.trigger().nativeElement.getClientRects();
    const anchor = rects[0];
    if (anchor.bottom < 0 || anchor.top > window.innerHeight) {
      this.close();
      return;
    }
    const { width, height } = panel.getBoundingClientRect();

    const maxLeft = window.innerWidth - width - VIEWPORT_MARGIN;
    this.left.set(Math.max(VIEWPORT_MARGIN, Math.min(anchor.left, maxLeft)));

    const below = anchor.bottom + TRIGGER_GAP;
    const fitsBelow = below + height <= window.innerHeight - VIEWPORT_MARGIN;
    this.top.set(fitsBelow ? below : Math.max(VIEWPORT_MARGIN, anchor.top - height - TRIGGER_GAP));
    this.isPlaced.set(true);
  }

  @HostListener('document:click', ['$event'])
  onDocumentClick(event: Event) {
    if (this.isOpen() && !this.host.nativeElement.contains(event.target as Node)) this.close();
  }

  @HostListener('document:keydown.escape')
  onEscape() {
    if (!this.isOpen()) return;
    this.close();
    this.trigger().nativeElement.focus();
  }

  @HostListener('window:scroll')
  @HostListener('window:resize')
  onViewportChange() {
    if (this.isOpen()) this.place();
  }
}
