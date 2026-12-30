export interface Card {
  name: string;
  suit: "Major Arcana" | "Cups" | "Wands" | "Swords" | "Pentacles";
  file: string;
  source: string;
  alt: string;
  width: number;
  height: number;
  featured: boolean;
}
// Only verified local faces. Keep the showcase absent until files are available.
export const cards: Card[] = [];
