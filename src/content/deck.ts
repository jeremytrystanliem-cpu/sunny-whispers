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
// Photographed cards from the owner's reading spread, not publisher scans.
const source = "Owner feedback archive, poster 01, reading photograph";
export const cards: Card[] = [
  {
    name: "The Tower",
    suit: "Major Arcana",
    file: "tower.webp",
    source,
    alt: "Petir menyambar menara biru di tengah langit gelap.",
    width: 88,
    height: 146,
    featured: true,
  },
  {
    name: "Six of Swords",
    suit: "Swords",
    file: "six-swords.webp",
    source,
    alt: "Kucing menyeberang dengan perahu yang membawa enam pedang.",
    width: 104,
    height: 173,
    featured: true,
  },
  {
    name: "Nine of Wands",
    suit: "Wands",
    file: "nine-wands.webp",
    source,
    alt: "Kucing putih memegang tongkat di depan deretan delapan tongkat.",
    width: 103,
    height: 172,
    featured: true,
  },
];
