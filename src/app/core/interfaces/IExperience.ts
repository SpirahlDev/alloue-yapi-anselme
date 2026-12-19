export enum ExperienceType {
    FULL_TIME = "CDI",
    FIXED_TERM = "CDD",
    INTERNSHIP = "Stage",
    FREELANCE = "Freelance",
}

export interface IExperience {
    role: string, // Intitulé du poste
    company: string, // Entreprise ou client
    project?: string, // Produit ou projet principal
    projectTitle?: string, // Titre du projet de la section Projets qui détaille celui-ci
    location?: string, // Ville / quartier
    type?: ExperienceType, // Type de contrat
    start_date: Date,
    end_date?: Date, // Absent = poste actuel
    missions: string[], // Réalisations principales (une phrase chacune)
    tags?: string[], // Technologies utilisées
    link?: string,
}
