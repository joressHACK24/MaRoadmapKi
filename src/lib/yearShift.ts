/** Décalage document → calendrier réel (année du PDF + 1). */
export const DOC_YEAR_OFFSET = 1 as const;

/** Affiche une étiquette de période avec années décalées (ex. "Jan–Mars 2026"). */
export function shiftPeriodLabel(label: string): string {
  return label.replace(/\b(20\d{2})\b/g, (_, y) =>
    String(Number(y) + DOC_YEAR_OFFSET),
  );
}
