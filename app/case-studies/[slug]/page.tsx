import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { FaArrowLeft, FaArrowUpRightFromSquare } from "react-icons/fa6";
import { ContactCta } from "@/components/contact-cta";
import { SplitHero } from "@/components/split-hero";
import { StructuredData } from "@/components/structured-data";
import { caseStudies } from "@/content/case-studies";
import { services } from "@/content/services";
import { breadcrumbs } from "@/lib/breadcrumbs";
import styles from "./case-study.module.css";

type Props = PageProps<"/case-studies/[slug]">;

/** Any other address under /case-studies shows the "not found" page. */
export const dynamicParams = false;

export function generateStaticParams() {
  return caseStudies.map(({ slug }) => ({ slug }));
}

async function getStudy(params: Props["params"]) {
  const { slug } = await params;
  // dynamicParams only lets known addresses through.
  return caseStudies.find((item) => item.slug === slug)!;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug, client, title, summary, images } = await getStudy(params);

  return {
    title: `${client}: ${title}`,
    description: summary,
    alternates: { canonical: `/case-studies/${slug}` },
    openGraph: { images: [images.desktop] },
  };
}

export default async function CaseStudyPage({ params }: Props) {
  const study = await getStudy(params);
  const { result } = study;
  const highest = Math.max(result.before.value, result.after.value);

  return (
    <>
      <StructuredData
        data={breadcrumbs(
          ["Case Studies", "/case-studies"],
          [study.client, `/case-studies/${study.slug}`],
        )}
      />
      <SplitHero
        top={
          <Link href="/case-studies" className={styles.back}>
            <FaArrowLeft aria-hidden />
            All case studies
          </Link>
        }
        title={study.title}
        text={study.summary}
        action={
          <>
            <a href={study.website} className="button">
              Visit {study.client}
              <FaArrowUpRightFromSquare aria-hidden />
            </a>
            {study.relation && (
              <p className={styles.relation}>{study.relation}</p>
            )}
          </>
        }
        picture={
          <div className={styles.screens}>
            <div className={styles.desktop}>
              <Image
                src={study.images.desktop}
                alt={study.images.alt}
                fill
                sizes="(max-width: 900px) 100vw, 520px"
                preload
              />
            </div>
            <div className={styles.phone}>
              <Image src={study.images.phone} alt="" fill sizes="160px" />
            </div>
          </div>
        }
      />

      <section className={styles.result}>
        <div className="container">
          <h2>{result.title}</h2>
          <dl>
            {[result.before, result.after].map(({ label, value }) => (
              <div key={label}>
                <dt>{label}</dt>
                <dd>
                  <span style={{ width: `${(value / highest) * 100}%` }} />
                  {value} {result.unit}
                </dd>
              </div>
            ))}
          </dl>
          <p>{result.note}</p>
        </div>
      </section>

      <section className={`container ${styles.story}`}>
        <div>
          <h2>{study.problem.title}</h2>
          <ul className={styles.problem}>
            {study.problem.points.map((point) => (
              <li key={point}>{point}</li>
            ))}
          </ul>
        </div>
        <div>
          <h2>{study.work.title}</h2>
          <ul className={styles.work}>
            {study.work.points.map(({ title, text }) => (
              <li key={title}>
                <h3>{title}</h3>
                <p>{text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className={`container ${styles.used}`}>
        <div>
          <h2>Services used</h2>
          <ul>
            {services
              .filter(({ slug }) => study.services.includes(slug))
              .map(({ slug, title }) => (
                <li key={slug}>
                  <Link href={`/services/${slug}`}>{title}</Link>
                </li>
              ))}
          </ul>
        </div>
        <div>
          <h2>Technology</h2>
          <p>{study.technology}</p>
        </div>
      </section>

      <ContactCta />
    </>
  );
}
