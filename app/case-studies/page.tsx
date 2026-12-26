import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { FaArrowRight } from "react-icons/fa6";
import { ContactCta } from "@/components/contact-cta";
import { PageHero } from "@/components/page-hero";
import { caseStudies, caseStudiesPage } from "@/content/case-studies";
import styles from "./case-studies.module.css";

export const metadata: Metadata = {
  title: caseStudiesPage.title,
  description: caseStudiesPage.text,
  alternates: { canonical: "/case-studies" },
};

export default function CaseStudiesPage() {
  return (
    <>
      <PageHero
        badge={caseStudiesPage.badge}
        title={caseStudiesPage.title}
        text={caseStudiesPage.text}
      />
      <ul className={`container ${styles.list}`}>
        {caseStudies.map(({ slug, client, title, summary, images }) => (
          <li key={slug}>
            <div className={styles.photo}>
              <div className={styles.screen}>
                <Image
                  src={images.desktop}
                  alt={images.alt}
                  fill
                  sizes="(max-width: 900px) 100vw, 600px"
                />
              </div>
            </div>
            <div className={styles.text}>
              <p className="badge">{client}</p>
              <h2>
                <Link href={`/case-studies/${slug}`}>{title}</Link>
              </h2>
              <p>{summary}</p>
              <span className={`button ${styles.more}`} aria-hidden>
                Read the case study
                <FaArrowRight />
              </span>
            </div>
          </li>
        ))}
      </ul>
      <ContactCta />
    </>
  );
}
