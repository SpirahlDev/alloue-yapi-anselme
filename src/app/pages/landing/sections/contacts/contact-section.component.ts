import { TrackClickDirective } from '../../../../shared/directives/track-click.directive';
import { Component, input } from '@angular/core';
import { AnselmeAlloue } from '../../../../core/model/anselme-alloue';
import { BaseService } from '../../../../core/services/base.service';
import { SectionTitleComponent } from "../../../../shared/ui-kit/section-title/section-title.component";

@Component({
  selector: 'app-contact-section',
  imports: [TrackClickDirective, SectionTitleComponent],
  templateUrl: './contact-section.component.html',
  styleUrl: './contact-section.component.css'
})
export class ContactSectionComponent {
  readonly cv = input<AnselmeAlloue>();

  constructor(private baseService: BaseService) {}

  getUri(url: string) {
    return this.baseService.getLink(url);
  }
}
