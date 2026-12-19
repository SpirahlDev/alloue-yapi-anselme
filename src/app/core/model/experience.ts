import { ExperienceType, IExperience } from "../interfaces/IExperience";

export class Experience implements IExperience {
    declare role: string;
    declare company: string;
    declare project?: string;
    declare projectTitle?: string;
    declare location?: string;
    declare type?: ExperienceType;
    declare start_date: Date;
    declare end_date?: Date;
    declare missions: string[];
    declare tags?: string[];
    declare link?: string;

    constructor(experienceRawData: IExperience) {
        Object.assign(this, experienceRawData);
    }

    get isCurrent(): boolean {
        return !this.end_date;
    }
}
