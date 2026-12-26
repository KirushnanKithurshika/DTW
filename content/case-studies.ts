export type CaseStudy = {
  /** Last part of the page address: /case-studies/<slug> */
  slug: string;
  client: string;
  title: string;
  summary: string;
  /** Said openly when the client is one of our own companies. */
  relation?: string;
  website: string;
  images: { desktop: string; phone: string; alt: string };
  /** Only real, measured numbers. "note" says how and when they were measured. */
  result: {
    title: string;
    before: { label: string; value: number };
    after: { label: string; value: number };
    unit: string;
    note: string;
  };
  problem: { title: string; points: string[] };
  work: { title: string; points: { title: string; text: string }[] };
  /** Services from content/services.ts that were used. */
  services: string[];
  technology: string;
};

export const caseStudies: CaseStudy[] = [
  {
    slug: "dt-energy-website",
    client: "DT Energy",
    title: "A lighter, clearer website for a solar company",
    summary:
      "DT Energy installs rooftop solar systems for homes and businesses in Sri Lanka. We rebuilt its website so it opens quickly on a phone, speaks three languages and helps people plan their solar system.",
    relation: "DT Energy is part of Dream Trillions.",
    website: "https://www.dtenergy.lk/",
    images: {
      desktop: "/images/dt-energy-website-desktop.jpg",
      phone: "/images/dt-energy-website-phone.jpg",
      alt: "The new DT Energy home page, with a 3D house that has solar panels, an inverter and a battery",
    },
    result: {
      title: "95% less data to open the home page",
      before: { label: "Old website", value: 33.5 },
      after: { label: "New website", value: 1.6 },
      unit: "MB",
      note: "Data downloaded to open the home page at phone size, with the 3D house. Measured on 24 and 25 December 2026, before the new website went live.",
    },
    problem: {
      title: "What was wrong",
      points: [
        "The home page downloaded every photo at full size, which is slow and costly on mobile data.",
        "The page sent to search engines had almost no text in it until its scripts had run.",
        "Products, services and careers had no proper addresses of their own to find or share.",
      ],
    },
    work: {
      title: "What we built",
      points: [
        {
          title: "Clear pages in three languages",
          text: "Products, services, projects and careers each have their own address in English, Tamil and Sinhala, with the full text ready for search engines.",
        },
        {
          title: "A solar home in 3D",
          text: "The front page shows a house making, storing and using solar power through a day and a night. Slower phones get a still picture.",
        },
        {
          title: "Three calculators",
          text: "Visitors can work out their electricity bill, see what size of solar system suits them, and check if a system they own works well.",
        },
        {
          title: "Real projects up front",
          text: "Finished installations are shown with their photos, system size and monthly output.",
        },
        {
          title: "Quote and job forms",
          text: "The forms check each answer and explain in plain words what needs fixing.",
        },
        {
          title: "Ready for an app",
          text: "Company details, products and form rules are kept in one shared place, so a future customer app can use them too.",
        },
      ],
    },
    services: ["software-web-mobile", "ui-ux-design"],
    technology: "Next.js, React and TypeScript",
  },
];

/** Text at the top of the Case Studies page. */
export const caseStudiesPage = {
  badge: "Our Work",
  title: "Case Studies",
  text: "See the problems we were asked to solve, what we built, and what changed.",
};
