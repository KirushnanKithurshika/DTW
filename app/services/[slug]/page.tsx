import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  FaArrowLeft,
  FaArrowRight,
  FaArrowUpRightFromSquare,
} from "react-icons/fa6";
import { ContactCta } from "@/components/contact-cta";
import { SplitHero } from "@/components/split-hero";
import { StructuredData } from "@/components/structured-data";
import { home } from "@/content/home";
import { services } from "@/content/services";
import { site } from "@/content/site";
import { breadcrumbs } from "@/lib/breadcrumbs";
import styles from "./service.module.css";

type Props = PageProps<"/services/[slug]">;

/** Any other address under /services shows the "not found" page. */
export const dynamicParams = false;

export function generateStaticParams() {
  return services.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const service = services.find((item) => item.slug === slug);
  if (!service) return {};

  return {
    title: service.title,
    description: service.description,
    alternates: { canonical: `/services/${slug}` },
  };
}

export default async function ServicePage({ params }: Props) {
  const { slug } = await params;
  const service = services.find((item) => item.slug === slug);
  if (!service) notFound();

  const { title, description, icon: Icon, offers } = service;
  const others = services.filter((item) => item !== service);

  return (
    <>
      <StructuredData
        data={{
          "@type": "Service",
          name: title,
          description,
          url: `${site.url}/services/${slug}`,
          provider: {
            "@type": "Organization",
            name: site.legalName,
            url: site.url,
          },
          areaServed: "LK",
        }}
      />
      <StructuredData
        data={breadcrumbs(["Services", "/services"], [title, `/services/${slug}`])}
      />
      <SplitHero
        top={
          <Link href="/services" className={styles.back}>
            <FaArrowLeft aria-hidden />
            All services
          </Link>
        }
        title={title}
        text={description}
        action={
          <Link href="/contact" className="button">
            Get in touch
            <FaArrowRight aria-hidden />
          </Link>
        }
        picture={
          <div className={styles.picture} aria-hidden>
            <span className={styles.icon}>
              <Icon />
            </span>
            <span />
            <span />
            <span />
          </div>
        }
      />

      <section className={`container ${styles.offers}`}>
        <h2>What we can do for you</h2>
        <ul>
          {offers.map((offer) => (
            <li key={offer.title}>
              <h3>{offer.title}</h3>
              <p>{offer.text}</p>
            </li>
          ))}
        </ul>
        {slug === "renewable-energy" && (
          <div className={styles.dtEnergy}>
            <Image
              src="/images/dt-energy-logo.png"
              alt="DT Energy"
              width={294}
              height={101}
            />
            <p>{home.dtEnergy.text}</p>
            <a href={home.dtEnergy.url} className="button">
              Visit DT Energy
              <FaArrowUpRightFromSquare aria-hidden />
            </a>
          </div>
        )}
      </section>

      <nav className={styles.others} aria-labelledby="other-services">
        <div className="container">
          <h2 id="other-services">Our other services</h2>
          <ul>
            {others.map((item) => (
              <li key={item.slug}>
                <Link href={`/services/${item.slug}`}>
                  <item.icon aria-hidden />
                  {item.title}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </nav>

      <ContactCta />
    </>
  );
}
