import type { IconType } from "react-icons";
import {
  FaBrain,
  FaChartLine,
  FaCloud,
  FaCode,
  FaPenRuler,
  FaSolarPanel,
} from "react-icons/fa6";

export type Service = {
  /** Last part of the page address: /services/<slug> */
  slug: string;
  title: string;
  description: string;
  icon: IconType;
  /** "What we can do for you" on the service's own page. */
  offers: { title: string; text: string }[];
};

/** The menu, the service cards and the footer are all built from this list. */
export const services: Service[] = [
  {
    slug: "software-web-mobile",
    title: "Software, Web & Mobile Applications",
    description:
      "We build modern software platforms including enterprise systems, web applications, and mobile apps that help organizations streamline operations and scale efficiently.",
    icon: FaCode,
    offers: [
      {
        title: "Enterprise systems",
        text: "Internal platforms that bring your operations, records and teams into one place.",
      },
      {
        title: "Web applications",
        text: "Fast, secure web applications and websites that work on every screen size.",
      },
      {
        title: "Mobile apps",
        text: "Mobile apps that connect to the systems your business already uses.",
      },
      {
        title: "Integrations and maintenance",
        text: "Links between your tools, with updates and support after launch.",
      },
    ],
  },
  {
    slug: "ai-automation",
    title: "Artificial Intelligence & Automation",
    description:
      "AI-powered automation tools, intelligent assistants, and machine learning solutions that help businesses improve productivity and decision making.",
    icon: FaBrain,
    offers: [
      {
        title: "Automation tools",
        text: "Take repetitive work such as data entry and routine reports off your team’s hands.",
      },
      {
        title: "Intelligent assistants",
        text: "Assistants that answer common questions for your customers and staff.",
      },
      {
        title: "Machine learning",
        text: "Models that learn from your own data to support forecasts and decisions.",
      },
      {
        title: "AI in existing software",
        text: "AI features added to the systems you already run, without starting again.",
      },
    ],
  },
  {
    slug: "cloud-devops",
    title: "Cloud Infrastructure & DevOps",
    description:
      "Scalable cloud architecture, DevOps pipelines, infrastructure automation, and secure deployment environments for modern applications.",
    icon: FaCloud,
    offers: [
      {
        title: "Cloud architecture",
        text: "Cloud setups planned around your workload, so they can grow when you do.",
      },
      {
        title: "DevOps pipelines",
        text: "Automatic testing and release steps, so updates go out quickly and safely.",
      },
      {
        title: "Infrastructure automation",
        text: "Servers and services set up from code, so every environment is the same.",
      },
      {
        title: "Secure deployment",
        text: "Environments with controlled access, backups and monitoring in place.",
      },
    ],
  },
  {
    slug: "ui-ux-design",
    title: "UI / UX & Product Design",
    description:
      "Human-centered digital design focusing on usability, clean interfaces, and engaging product experiences.",
    icon: FaPenRuler,
    offers: [
      {
        title: "Usability",
        text: "Screens planned around how people really use them, so tasks take fewer steps.",
      },
      {
        title: "Interface design",
        text: "Clean, consistent interfaces for websites, web applications and mobile apps.",
      },
      {
        title: "Prototypes",
        text: "Clickable drafts you can try and comment on before development starts.",
      },
      {
        title: "Design systems",
        text: "Shared colours, text styles and components that keep every screen consistent.",
      },
    ],
  },
  {
    slug: "data-analytics",
    title: "Data Analytics & Business Intelligence",
    description:
      "Advanced analytics platforms and dashboards that transform raw data into meaningful insights for strategic decisions.",
    icon: FaChartLine,
    offers: [
      {
        title: "Dashboards",
        text: "The figures you need every day, in one clear view.",
      },
      {
        title: "Analytics platforms",
        text: "One place to explore data from across your business.",
      },
      {
        title: "Data preparation",
        text: "Raw data cleaned and combined, so your reports agree with each other.",
      },
      {
        title: "Business reporting",
        text: "Regular reports that turn results into decisions you can act on.",
      },
    ],
  },
  {
    slug: "renewable-energy",
    title: "Renewable Energy & Smart Systems",
    description:
      "Solar monitoring platforms, energy optimization systems, and smart infrastructure supporting sustainable energy adoption.",
    icon: FaSolarPanel,
    offers: [
      {
        title: "Solar monitoring",
        text: "Platforms that show how much your solar system produces, and flag problems.",
      },
      {
        title: "Energy optimization",
        text: "Systems that compare production with use, so less energy is wasted.",
      },
      {
        title: "Smart infrastructure",
        text: "Connected devices and controls that support sustainable energy.",
      },
      {
        title: "Solar installation",
        text: "Rooftop solar systems for homes and businesses, delivered by our company DT Energy.",
      },
    ],
  },
];

/** Text at the top of the Services page. */
export const servicesPage = {
  badge: "Dream Trillions Services",
  title: "Technology & Renewable Energy Solutions",
  text: "We build modern software systems, web applications, mobile apps, and renewable energy solutions that help businesses operate efficiently and grow sustainably.",
};
