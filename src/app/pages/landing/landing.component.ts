import { TrackClickDirective } from '../../shared/directives/track-click.directive';
import { AfterViewInit, Component } from '@angular/core';
import { TrackingService } from '../../core/tracking/tracking.service';
import { NavBarComponent } from "../../shared/components/nav-bar/nav-bar.component";
import { RealisationSectionComponent } from "./sections/projects/projects-section.component";
import { ContactSectionComponent } from "./sections/contacts/contact-section.component";
import { FooterComponent } from "../../shared/components/footer/footer.component";
import { PersonalDataService } from "../../core/services/personal-data.service";
import { TagPillComponent } from "../../shared/ui-kit/tag-pill/tag-pill.component";
import { TechnicalStackComponent } from "./sections/technical-stack/technical-stack.component";
import { SectionTitleComponent } from "../../shared/ui-kit/section-title/section-title.component";
import { AnselmeAlloue } from "../../core/model/anselme-alloue";
import { BaseService } from "../../core/services/base.service";
import { ExperienceSectionComponent } from "./sections/experiences/experience-section.component";
import { InfoPopoverComponent } from "../../shared/ui-kit/info-popover/info-popover.component";
import { ESATIC, UNIVERSITE_COTE_D_AZUR } from "../../core/database/institutions-data";
import { EducationSectionComponent } from "./sections/education/education-section.component";

@Component({
  selector: 'app-landing',
  imports: [TrackClickDirective, 
    NavBarComponent,
    FooterComponent,
    TagPillComponent,
    SectionTitleComponent,
    ExperienceSectionComponent,
    RealisationSectionComponent,
    TechnicalStackComponent,
    EducationSectionComponent,
    ContactSectionComponent,
    InfoPopoverComponent,
  ],
  templateUrl: './landing.component.html',
  styleUrl: './landing.component.css'
})
export class LandingComponent implements AfterViewInit {
  owner: AnselmeAlloue;
  readonly currentExperience;
  readonly esatic = ESATIC;
  readonly universiteCoteDAzur = UNIVERSITE_COTE_D_AZUR;

  constructor(public personalDataService: PersonalDataService, public baseService: BaseService, private tracking: TrackingService) {
    this.owner = this.personalDataService.me;
    this.currentExperience = this.personalDataService.experiences.find(experience => experience.isCurrent);
  }

  ngAfterViewInit(): void {
    this.tracking.observeSections(['accueil', 'propos', 'expriences', 'projets', 'stack-technique', 'formation', 'contact']);
  }

  getAge() {
    return this.personalDataService.age;
  }

  getUri(url: string) {
    return this.baseService.getLink(url);
  }

  scrollTo(event: Event, anchor: string) {
    event.preventDefault();
    document.getElementById(anchor)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
}
