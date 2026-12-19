export function generateSlug(str: string): string {
    return str
      .toLowerCase()
      .replace(/\s+/g, '-')        // Remplace les espaces par des tirets
      .replace(/[^\w\-]+/g, '')    // Supprime les caractères non-alphanumériques
      .replace(/\-\-+/g, '-')      // Remplace plusieurs tirets consécutifs par un seul tiret
      .replace(/^-+/, '')          // Supprime les tirets au début
      .replace(/-+$/, '');         // Supprime les tirets à la fin
}

export function formatYearRange(start: number, end?: number): string {
    return end ? `${start} - ${end}` : `Depuis ${start}`;
}


/** « Depuis juin 2025 », « mars 2025 - août 2025 » ou null si le projet n'a aucune date. */
export function formatProjectDateRange(project: { start_date?: Date; end_date?: Date }): string | null {
    const format = (date: Date | undefined): string =>
        date ? new Intl.DateTimeFormat('fr-FR', { month: 'long', year: 'numeric' }).format(new Date(date)) : '';

    const start = format(project.start_date);
    const end = format(project.end_date);

    if (start && end) return `${start} - ${end}`;
    if (start) return `Depuis ${start}`;
    if (end) return `Jusqu'en ${end}`;
    return null;
}
