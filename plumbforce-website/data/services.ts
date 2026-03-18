export type Service = {
  name: "Plumbing" | "Gasfitting" | "Drainage";
  slug: string;
  description: string;
  details: string;
  bullets: string[];
};

export const services: Service[] = [
  {
    name: "Plumbing",
    slug: "plumbing",
    description:
      "Full range of plumbing services for renovations, upgrades, repairs and maintenance by certified plumbers.",
    details:
      "Whether you need a complete bathroom renovation, hot water system upgrade, or emergency repairs, our certified plumbers deliver reliable, high-quality workmanship. We handle everything from minor fixes to major installations with professionalism and attention to detail.",
    bullets: [
      "Bathroom and kitchen plumbing renovations",
      "Hot water system installation and repairs",
      "Tap and fixture replacements",
      "Leak detection and repairs",
      "Pipe repairs and replacements",
      "Toilet repairs and installations",
      "General plumbing maintenance",
    ],
  },
  {
    name: "Gasfitting",
    slug: "gasfitting",
    description:
      "Installation, maintenance and repair services for gas cooking, hot water systems and bayonet points by certified gasfitters.",
    details:
      "Trust our certified gasfitters for safe, compliant gas installations and repairs. From gas cooking appliances to hot water systems and bayonet points, we ensure every job meets Western Australian safety standards and regulations.",
    bullets: [
      "Gas cooktop and oven installations",
      "Gas hot water system installation and servicing",
      "Bayonet point installation for heating",
      "Gas leak detection and repairs",
      "Gas line installations and modifications",
      "Gas appliance conversions",
      "Compliance certificates and safety checks",
    ],
  },
  {
    name: "Drainage",
    slug: "drainage",
    description:
      "Full range of drain services including maintenance and repairs. We have specialist drain unblocking tools at our disposal!",
    details:
      "Blocked drains? Our drainage specialists use advanced equipment and techniques to quickly diagnose and resolve any drainage issue. We handle everything from simple blockages to complex drainage system repairs and maintenance.",
    bullets: [
      "Blocked drain clearing and unblocking",
      "CCTV drain inspections",
      "High-pressure water jetting",
      "Drain repairs and replacements",
      "Stormwater drainage solutions",
      "Septic and pump pit installations",
      "Preventative drain maintenance",
    ],
  },
];
