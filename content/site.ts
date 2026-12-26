/** Company details used in the header, footer, contact page and search results. */
export const site = {
  name: "Dream Trillions",
  legalName: "Dream Trillions (Pvt) Ltd",
  url: "https://www.dreamtrillions.com",
  description:
    "Dream Trillions designs and develops reliable digital solutions that help businesses modernize operations, automate processes, and build scalable technology platforms for long-term growth.",
  footerText:
    "Dream Trillions develops modern technology solutions including AI systems, cloud platforms, web & mobile applications, and renewable energy technologies that help businesses grow efficiently in the digital era.",
  /** Shown on the Contact page and given to search engines. The head office comes first. */
  offices: [
    { name: "Head Office", street: "324, Havelock Road", city: "Colombo" },
    { name: "Trincomalee Branch", street: "28/4, Green Road", city: "Trincomalee" },
  ],
  phone: { label: "+94 713339201", href: "tel:+94713339201" },
  email: {
    label: "info@dreamtrillions.com",
    href: "mailto:info@dreamtrillions.com",
  },
};

/** Main menu. "Services" also opens the list in content/services.ts. */
export const navigation = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Case Studies", href: "/case-studies" },
  { label: "Careers", href: "/careers" },
];
