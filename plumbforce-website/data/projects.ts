export type Project = {
  id: string;
  title: string;
  description: string;
  category: "Plumbing" | "Gasfitting" | "Drainage";
  imageSrc: string;
  imageAlt: string;
};

export const projects: Project[] = [
  {
    id: "septic-pump-pit-01",
    title: "Septic Pump Pit Installation",
    description:
      "Complete septic and pump pit installation for a granny flat addition. The sewer connection was above the granny flat, so we designed and installed a pump pit solution to ensure proper drainage. Challenging work completed in hot WA conditions.",
    category: "Drainage",
    imageSrc: "/images/project-septic-pump-pit-01.webp",
    imageAlt:
      "In-ground pump pit installation for granny flat sewer connection in WA",
  },
  {
    id: "bathroom-renovation-01",
    title: "Modern Bathroom Renovation",
    description:
      "Full bathroom plumbing renovation including new fixtures, hot water connections, and drainage upgrades. Quality workmanship with attention to detail throughout.",
    category: "Plumbing",
    imageSrc: "/images/project-bathroom-reno-01.webp",
    imageAlt: "Bathroom plumbing renovation work completed by PlumbForce W.A",
  },
  {
    id: "gas-installation-01",
    title: "Gas Cooking Installation",
    description:
      "Professional gas cooktop and oven installation with new gas lines and bayonet points. All work completed to WA gas safety standards with compliance certification.",
    category: "Gasfitting",
    imageSrc: "/images/project-gas-install-01.webp",
    imageAlt: "Gas cooking appliance installation in Joondalup kitchen",
  },
  {
    id: "hot-water-upgrade-01",
    title: "Hot Water System Upgrade",
    description:
      "Replaced old hot water system with modern energy-efficient unit. Includes both plumbing and gas fitting work with full compliance and warranty.",
    category: "Gasfitting",
    imageSrc: "/images/project-hot-water-01.webp",
    imageAlt: "Hot water system plumbing and gas fitting service in Joondalup",
  },
  {
    id: "drainage-repair-01",
    title: "Drainage System Repair",
    description:
      "Comprehensive drainage maintenance and repair using specialist drain unblocking equipment. CCTV inspection revealed root intrusion, which was cleared with high-pressure water jetting.",
    category: "Drainage",
    imageSrc: "/images/project-drainage-01.webp",
    imageAlt:
      "Drainage maintenance and drain unblocking equipment in use",
  },
  {
    id: "commercial-plumbing-01",
    title: "Commercial Plumbing Service",
    description:
      "Ongoing plumbing maintenance for commercial property in northern suburbs. Regular inspections, repairs, and preventative maintenance to keep operations running smoothly.",
    category: "Plumbing",
    imageSrc: "/images/project-commercial-01.webp",
    imageAlt: "Commercial plumbing service in Perth northern suburbs",
  },
];
