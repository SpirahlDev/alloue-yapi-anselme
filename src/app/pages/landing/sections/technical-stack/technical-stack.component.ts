import { Component, computed, input } from '@angular/core';
import { AnselmeAlloue } from '../../../../core/model/anselme-alloue';
import { Technology } from '../../../../core/model/technology';
import { TechnoCategory } from '../../../../core/interfaces/ITechnology';
import { BaseService } from '../../../../core/services/base.service';
import { SectionTitleComponent } from "../../../../shared/ui-kit/section-title/section-title.component";

interface TechnologyGroup {
  category: TechnoCategory;
  label: string;
  technologies: Technology[];
}

@Component({
  selector: 'app-technical-stack',
  imports: [SectionTitleComponent],
  templateUrl: './technical-stack.component.html',
  styleUrl: './technical-stack.component.css'
})
export class TechnicalStackComponent {
  readonly cv = input<AnselmeAlloue>();

  readonly groups = computed<TechnologyGroup[]>(() => {
    const technologies = this.cv()?.technologies ?? [];
    return Technology.getAllCategories()
      .map(category => ({
        category,
        label: Technology.getCategoryLabel(category),
        technologies: technologies.filter(techno => techno.category === category),
      }))
      .filter(group => group.technologies.length > 0);
  });

  constructor(private baseService: BaseService) {}

  getIconUrl(techno: Technology): string | null {
    return techno.iconUrl ? this.baseService.getLink(techno.iconUrl) : null;
  }
}
