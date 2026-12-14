import { Icon } from "../../shared/ui-kit/icon/interfaces/Icon";

export type SkillCategory = "BACKEND" | "FRONTEND" | "MOBILE" | "DATA" | "DEVOPS" | "TOOLS";

export enum TechnoCategory{
    BACKEND="BACKEND",
    FRONTEND="FRONTEND",
    MOBILE="MOBILE",
    DATA="DATA",
    DEVOPS="DEVOPS",
    TOOLS="TOOLS"
}

export const TECHNO_CATEGORY_LABELS: Record<TechnoCategory, string> = {
    [TechnoCategory.BACKEND]: 'Backend',
    [TechnoCategory.FRONTEND]: 'Frontend',
    [TechnoCategory.MOBILE]: 'Mobile',
    [TechnoCategory.DATA]: 'Données & messages',
    [TechnoCategory.DEVOPS]: 'DevOps',
    [TechnoCategory.TOOLS]: 'Outils',
};

export interface ITechnology{
    name:string,
    category: TechnoCategory;
    icon?:Icon;
    description?:string;
}
