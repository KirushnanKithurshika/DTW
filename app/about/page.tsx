import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { FaArrowRight } from "react-icons/fa6";
import { BrandMark } from "@/components/brand-mark";
import { ContactCta } from "@/components/contact-cta";
import { PageHero } from "@/components/page-hero";
import { about } from "@/content/about";
import { home } from "@/content/home";
import { team } from "@/content/team";
import styles from "./about.module.css";

export const metadata: Metadata = {
  title: "About Us",
  description: about.text,
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  const { whoWeAre, whatWeDo, principles } = about;

  return (
    <>
      <PageHero badge={about.badge} title={about.title} text={about.text} />

      <section className={`container ${styles.who}`}>
        <div className={styles.photo}>
          <Image
            src="/images/workspace.jpg"
            alt="A desk with a laptop, notebooks and app sketches in front of a whiteboard"
            fill
            sizes="(max-width: 900px) 100vw, 600px"
          />
        </div>
        <div className={styles.whoText}>
          <h2>{whoWeAre.title}</h2>
          {whoWeAre.paragraphs.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
          <h3>{whatWeDo.title}</h3>
          <p>{whatWeDo.text}</p>
          {team.length > 0 && (
            <Link href="/team" className={`button ${styles.team}`}>
              Meet the team
              <FaArrowRight aria-hidden />
            </Link>
          )}
        </div>
      </section>

      <section className={styles.principles}>
        <BrandMark className={styles.mark} />
        <ul className="container">
          {principles.map(({ title, text }) => (
            <li key={title}>
              <h2>{title}</h2>
              <p>{text}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className={`container ${styles.why}`}>
        <h2>{home.whyUs.title}</h2>
        <ul>
          {home.whyUs.reasons.map(({ title, text }) => (
            <li key={title}>
              <h3>{title}</h3>
              <p>{text}</p>
            </li>
          ))}
        </ul>
      </section>

      <ContactCta />
    </>
  );
}
