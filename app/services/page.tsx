import type { Metadata } from "next";
import { ContactCta } from "@/components/contact-cta";
import { PageHero } from "@/components/page-hero";
import { ServiceGrid } from "@/components/service-grid";
import { servicesPage } from "@/content/services";
import styles from "./services.module.css";

export const metadata: Metadata = {
  title: "Services",
  description: servicesPage.text,
  alternates: { canonical: "/services" },
};

export default function ServicesPage() {
  return (
    <>
      <PageHero
        badge={servicesPage.badge}
        title={servicesPage.title}
        text={servicesPage.text}
      />
      <section className={`container ${styles.all}`} aria-label="All services">
        <ServiceGrid />
      </section>
      <ContactCta />
    </>
  );
}
