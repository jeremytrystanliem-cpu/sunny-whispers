export interface Testimonial {
  id: string;
  quote: string;
  attribution?: string;
}
// Only approved, sanitized quotes may be added.
export const testimonials: Testimonial[] = [];
