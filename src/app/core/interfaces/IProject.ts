export enum ProjectCategory {
    WEB_APPLICATION = "Application web",
    MOBILE_APP = "Application mobile",
}

export interface IProject{
    title:string,
    placeholder:string, // Description courte (92-100 caractères max)
    description:string, // Description complète
    category:ProjectCategory, // Catégorie du projet
    role?:string, // Rôle tenu sur le projet
    company?:string, // Entreprise ou client
    featured?:boolean, // Mis en avant dans "Projets phares"
    start_date?: Date, // Date de début du projet (optionnel)
    end_date?: Date, // Date de fin du projet (optionnel)
    link?:string, // Lien vers le projet (optionnel)
    screenshots?:string[], // Array d'URLs des captures d'écran (optionnel)
    screenshotCaptions?:string[], // Légende de chaque capture, dans le même ordre (optionnel)
    tags?:string[] // Tags pour technologies, catégories, etc. (optionnel)
}
