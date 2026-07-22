export interface Testimonial {
  name: string;
  track: "Full Stack AI Development" | "DevOps & Cloud Engineering";
  category: "Category A" | "Category B" | "Category C";
  university?: string;
  quote: string;
  outcome?: string;
  placeholder?: boolean;
}

// Add real testimonials here before publishing.
// Leave this array empty to render the "Coming Soon" state — do NOT add fake quotes.
//
// Example entry:
// {
//   name: "Student Name",
//   track: "Full Stack AI Development",
//   category: "Category B",
//   university: "FAST NUCES",
//   quote: "...",
//   outcome: "Secured a frontend developer role at ...",
//   placeholder: false,
// }
export const testimonials: Testimonial[] = [];
