import { FaEnvelope, FaPhone } from "react-icons/fa6";
import { site } from "@/content/site";
import styles from "./direct-contact.module.css";

/** Shown in place of a form while the forms service has no address. */
export function DirectContact({ subject }: { subject?: string }) {
  const query = subject ? `?subject=${encodeURIComponent(subject)}` : "";

  return (
    <div className={styles.buttons}>
      <a href={`${site.email.href}${query}`} className="button">
        <FaEnvelope aria-hidden />
        {site.email.label}
      </a>
      <a href={site.phone.href} className="button buttonLight">
        <FaPhone aria-hidden />
        {site.phone.label}
      </a>
    </div>
  );
}
