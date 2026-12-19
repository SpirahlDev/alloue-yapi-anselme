import { Injectable, signal } from '@angular/core';

/** Permet à une autre section d'ouvrir la fiche détaillée d'un projet. */
@Injectable({ providedIn: 'root' })
export class ProjectModalService {
  readonly requestedTitle = signal<string | null>(null);

  open(title: string): void {
    this.requestedTitle.set(title);
  }
}
