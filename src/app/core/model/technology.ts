import { Icon } from "../../shared/ui-kit/icon/interfaces/Icon";
import { ITechnology, TECHNO_CATEGORY_LABELS, TechnoCategory } from "../interfaces/ITechnology";

export class Technology implements ITechnology{
    declare icon?: Icon;
    declare name: string;
    declare category: TechnoCategory;
    declare description?: string;

    constructor(technlogoyData:ITechnology){
        Object.assign(this,technlogoyData);
    }

    get iconUrl(): string | null {
        return typeof this.icon?.value === 'string' ? this.icon.value : null;
    }

    static getAllCategories(): TechnoCategory[]{
        return Object.values(TechnoCategory);
    }

    static getCategoryLabel(category: TechnoCategory): string {
        return TECHNO_CATEGORY_LABELS[category];
    }
}
