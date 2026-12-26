import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { FaArrowRight, FaArrowUpRightFromSquare } from "react-icons/fa6";
import { BrandMark } from "@/components/brand-mark";
import { ContactCta } from "@/components/contact-cta";
import { OldAddressRedirect } from "@/components/old-address-redirect";
import { ServiceGrid } from "@/components/service-grid";
import { StructuredData } from "@/components/structured-data";
import { home } from "@/content/home";
import { site } from "@/content/site";
import styles from "./page.module.css";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

const organization = {
  "@type": "Organization",
  name: site.legalName,
  url: site.url,
  logo: `${site.url}/images/logo.png`,
  description: site.description,
  email: site.email.label,
  telephone: site.phone.label,
  address: site.offices.map(({ street, city }) => ({
    "@type": "PostalAddress",
    streetAddress: street,
    addressLocality: city,
    addressCountry: "LK",
  })),
  subOrganization: {
    "@type": "Organization",
    name: "DT Energy",
    url: home.dtEnergy.url,
  },
};

export default function HomePage() {
  const { hero, services, backendSupport, whyUs, dtEnergy } = home;

  return (
    <>
      <OldAddressRedirect />
      <StructuredData data={organization} />

      <section className={styles.hero}>
        <div className={styles.heroMarks}>
          <BrandMark />
          <BrandMark />
        </div>
        <div className={`container ${styles.heroCard}`}>
          <div className={styles.heroText}>
            <p className="badge">{hero.badge}</p>
            <h1>{hero.title}</h1>
            <p>{hero.text}</p>
            <div className={styles.heroButtons}>
              <a href="#services" className="button">
                Explore Our Services
                <FaArrowRight aria-hidden />
              </a>
              <Link href="/book-a-call" className="button buttonLight">
                Book a call
              </Link>
            </div>
            <ul className={styles.tags}>
              {hero.tags.map((tag) => (
                <li key={tag}>{tag}</li>
              ))}
            </ul>
          </div>
          <div className={styles.heroPicture}>
            <BrandMark frameOnly />
            <div className={styles.heroPhoto}>
              <Image
                src="/images/workspace.jpg"
                alt="A desk with a laptop, notebooks and app sketches in front of a whiteboard"
                fill
                sizes="(max-width: 900px) 100vw, 640px"
                preload
              />
            </div>
          </div>
        </div>
      </section>

      <section id="services" className={styles.services}>
        <div className="container">
          <div className={styles.servicesHead}>
            <p className="badge">{services.badge}</p>
            <h2>{services.title}</h2>
            <p>{services.text}</p>
          </div>
          <ServiceGrid />
        </div>
      </section>

      <section className={styles.support}>
        <div className={`container ${styles.supportInner}`}>
          <div>
            <h2>{backendSupport.title}</h2>
            <p>{backendSupport.text}</p>
          </div>
          <ul className={styles.honeycomb}>
            {backendSupport.areas.map((area) => (
              <li key={area}>{area}</li>
            ))}
          </ul>
        </div>
      </section>

      <section className={styles.why}>
        <div className={`container ${styles.whyInner}`}>
          <div>
            <h2>{whyUs.title}</h2>
            <p>{whyUs.text}</p>
            <Link href="/about" className="button">
              More about us
              <FaArrowRight aria-hidden />
            </Link>
          </div>
          <ul className={styles.reasons}>
            {whyUs.reasons.map(({ title, text }) => (
              <li key={title}>
                <h3>{title}</h3>
                <p>{text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className={`container ${styles.dtEnergy}`}>
        <div className={styles.dtEnergyText}>
          <Image
            src="/images/dt-energy-logo.png"
            alt="DT Energy"
            width={294}
            height={101}
          />
          <h2>{dtEnergy.title}</h2>
          <p>{dtEnergy.text}</p>
          <div className={styles.dtEnergyLinks}>
            <a href={dtEnergy.url} className="button">
              Visit DT Energy
              <FaArrowUpRightFromSquare aria-hidden />
            </a>
            <Link
              href="/case-studies/dt-energy-website"
              className="button buttonLight"
            >
              See how we built its website
            </Link>
          </div>
        </div>
        <div className={styles.dtEnergyPhoto}>
          <Image
            src="/images/dt-energy-solar-roof.jpg"
            alt="Solar panels installed by DT Energy on a red metal roof"
            fill
            sizes="(max-width: 860px) 100vw, 640px"
          />
        </div>
      </section>

      <ContactCta />
    </>
  );
}
