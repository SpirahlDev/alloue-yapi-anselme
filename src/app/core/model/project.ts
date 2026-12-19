import { IProject, ProjectCategory } from "../interfaces/IProject";

export class Project implements IProject{
    declare title: string;
    declare placeholder: string;
    declare description: string;
    declare category: ProjectCategory;
    declare role?: string | undefined;
    declare company?: string | undefined;
    declare featured?: boolean | undefined;
    declare start_date?: Date | undefined;
    declare end_date?: Date | undefined;
    declare link?: string | undefined;
    declare screenshots?: string[] | undefined;
    declare screenshotCaptions?: string[] | undefined;
    declare tags?: string[] | undefined;
    
    constructor(projectRawData:IProject){
        Object.assign(this,projectRawData);
    }

    
    
}