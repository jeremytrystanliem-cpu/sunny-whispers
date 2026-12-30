export interface Testimonial {
  id: string;
  quote: string;
  attribution?: string;
}
// Owner confirmed publication permission; excerpts transcribed from original
// feedback images. No names, contact details, timestamps or raw chat assets.
export const testimonials: Testimonial[] = [
  {
    id: "T02",
    quote:
      "membantu bangett dan penjelasannya to the pointt bikin aku ga bingunggg",
    attribution: "Pelanggan anonim",
  },
  {
    id: "T03",
    quote: "kmnya juga enak bgt diajak curhat n diskusi banyaakkk",
    attribution: "Pelanggan anonim",
  },
];
