import Link from "next/link";
import { FaArrowUp, FaEnvelope, FaLocationDot, FaPhone } from "react-icons/fa6";
import { CurrentYear } from "@/components/current-year";
import { services } from "@/content/services";
import { navigation, site } from "@/content/site";
import { team } from "@/content/team";
import styles from "./footer.module.css";

export function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.columns}`}>
        <div>
          <h2>{site.name}</h2>
          <p>{site.footerText}</p>
        </div>

        <nav aria-label="Quick links">
          <h3>Quick Links</h3>
          <ul>
            {[
              ...navigation,
              ...(team.length ? [{ label: "Our Team", href: "/team" }] : []),
              { label: "Book a Call", href: "/book-a-call" },
              { label: "Contact", href: "/contact" },
            ].map(
              ({ label, href }) => (
                <li key={href}>
                  <Link href={href}>{label}</Link>
                </li>
              ),
            )}
          </ul>
        </nav>

        <nav aria-label="Services">
          <h3>Our Services</h3>
          <ul>
            {services.map(({ slug, title }) => (
              <li key={slug}>
                <Link href={`/services/${slug}`}>{title}</Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h3>Contact</h3>
          <ul className={styles.contact}>
            <li>
              <FaLocationDot aria-hidden />
              {site.location}
            </li>
            <li>
              <FaPhone aria-hidden />
              <a href={site.phone.href}>{site.phone.label}</a>
            </li>
            <li>
              <FaEnvelope aria-hidden />
              <a href={site.email.href}>{site.email.label}</a>
            </li>
          </ul>
        </div>
      </div>

      <div className={styles.bottom}>
        <div className="container">
          <p>
            © <CurrentYear builtIn={new Date().getFullYear()} /> {site.legalName}. All Rights Reserved.
          </p>
          <a href="#top" className={styles.toTop} aria-label="Back to top">
            <FaArrowUp aria-hidden />
          </a>
        </div>
      </div>
    </footer>
  );
}
