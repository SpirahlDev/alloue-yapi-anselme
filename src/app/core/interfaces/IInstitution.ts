export interface IInstitutionProgram {
    title: string,
    period: string,
    isCurrent: boolean,
}

export interface IInstitution {
    name: string,
    fullName?: string,
    location: string,
    image?: string,
    programs: IInstitutionProgram[],
    note?: string,
}
