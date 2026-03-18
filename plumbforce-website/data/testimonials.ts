export type Review = {
  author: string;
  body: string;
  sourceLabel: "Website testimonial" | "Google (UNSPECIFIED)";
  datePublished?: string;
  ratingValue?: number;
};

export const testimonials: Review[] = [
  {
    author: "Sarah M.",
    body: "Professional service from start to finish. PlumbForce W.A arrived on time, fixed our blocked drain quickly, and left everything clean. Highly recommend!",
    sourceLabel: "Website testimonial",
  },
  {
    author: "Michael T.",
    body: "Had our gas hot water system installed by the team. Great communication, fair pricing, and quality work. Will definitely use them again.",
    sourceLabel: "Website testimonial",
  },
  {
    author: "Jennifer L.",
    body: "Called them for an emergency leak on a Sunday. They were responsive, professional and got it sorted fast. Really appreciated their help.",
    sourceLabel: "Website testimonial",
  },
  {
    author: "David K.",
    body: "Completed a full bathroom renovation for us. The plumbing work was top-notch and they were respectful of our home throughout the project.",
    sourceLabel: "Website testimonial",
  },
];
