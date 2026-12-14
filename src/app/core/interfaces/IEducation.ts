export interface IEducation {
    degree: string,
    school: string,
    location?: string,
    start_year: number,
    end_year?: number, // Absent = en cours
    note?: string,
}
