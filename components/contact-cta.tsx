import Link from "next/link";
import { FaArrowRight, FaEnvelope, FaPhone } from "react-icons/fa6";
import { BrandMark } from "@/components/brand-mark";
import { contactCta } from "@/content/contact";
import { site } from "@/content/site";
import styles from "./contact-cta.module.css";

export function ContactCta() {
  return (
    <section className={styles.section}>
      <div className={`container ${styles.inner}`}>
        <div className={styles.text}>
          <h2>{contactCta.title}</h2>
          <p>{contactCta.text}</p>
          <div className={styles.buttons}>
            <Link href="/book-a-call" className="button">
              Book a call
              <FaArrowRight aria-hidden />
            </Link>
            <Link href="/contact" className="button buttonLight">
              Send a message
            </Link>
          </div>
        </div>
        <ul className={styles.details}>
          <li>
            <a href={site.phone.href}>
              <FaPhone aria-hidden />
              {site.phone.label}
            </a>
          </li>
          <li>
            <a href={site.email.href}>
              <FaEnvelope aria-hidden />
              {site.email.label}
            </a>
          </li>
        </ul>
      </div>
      <BrandMark className={styles.mark} />
    </section>
  );
}
