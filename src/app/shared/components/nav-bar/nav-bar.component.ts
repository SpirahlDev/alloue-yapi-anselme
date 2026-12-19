import { TrackClickDirective } from '../../directives/track-click.directive';
import { CommonModule } from '@angular/common';
import { AfterViewInit, Component, HostListener, OnDestroy } from '@angular/core';
import { RouterLink } from '@angular/router';
import { NavLinkItemComponent } from "./nav-link-item/nav-link-item.component";
import { INavLink } from '../../../core/interfaces/INavLink';
import { generateSlug } from '../../../core/utils/utils';
import { BaseService } from '../../../core/services/base.service';
import { PersonalDataService } from '../../../core/services/personal-data.service';

@Component({
  selector: 'app-nav-bar',
  imports: [TrackClickDirective, RouterLink, CommonModule, NavLinkItemComponent],
  templateUrl: './nav-bar.component.html',
  styleUrl: './nav-bar.component.css'
})
export class NavBarComponent implements AfterViewInit, OnDestroy {
  navLinks: INavLink[] = [
    { title: 'À propos' },
    { title: 'Expériences' },
    { title: 'Projets' },
    { title: 'Stack technique' },
    { title: 'Formation' },
    { title: 'Contact' },
  ];

  isMenuOpen = false;
  activeAnchor: string | null = null;
  readonly cvUrl: string;

  private observer?: IntersectionObserver;
  private readonly anchorsByTarget = new Map<Element, string>();

  constructor(baseService: BaseService, personalDataService: PersonalDataService) {
    this.cvUrl = baseService.getLink(personalDataService.me.cvPath);
  }

  ngAfterViewInit(): void {
    if (typeof IntersectionObserver === 'undefined') {
      return;
    }

    // Surligne dans le menu la section actuellement à l'écran
    this.observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          this.activeAnchor = this.anchorsByTarget.get(entry.target) ?? null;
        }
      }
    }, { rootMargin: '-40% 0px -55% 0px' });

    // Les titres de section sont rendus après la barre de navigation
    setTimeout(() => {
      for (const link of this.navLinks) {
        const anchor = this.getAnchorName(link);
        const element = document.getElementById(anchor);
        const section = element?.closest('app-section-title')?.parentElement ?? element;
        if (section) {
          this.anchorsByTarget.set(section, anchor);
          this.observer?.observe(section);
        }
      }
    });
  }

  // En bas de page, la dernière section peut ne jamais atteindre le milieu de l'écran
  @HostListener('window:scroll')
  onScroll(): void {
    const reachedBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4;
    if (reachedBottom) {
      this.activeAnchor = this.getAnchorName(this.navLinks[this.navLinks.length - 1]);
    }
  }

  ngOnDestroy(): void {
    this.observer?.disconnect();
  }

  toggleMenu() {
    this.isMenuOpen = !this.isMenuOpen;
  }

  closeMenu() {
    this.isMenuOpen = false;
  }

  getAnchorName(nav: INavLink) {
    return nav.customAnchor ?? `${generateSlug(nav.title)}`;
  }
}
