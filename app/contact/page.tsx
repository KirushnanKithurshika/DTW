import type { Metadata } from "next";
import Link from "next/link";
import { FaEnvelope, FaLocationDot, FaPhone } from "react-icons/fa6";
import { DirectContact } from "@/components/direct-contact";
import { Field } from "@/components/field";
import { PageHero } from "@/components/page-hero";
import { SendForm } from "@/components/send-form";
import { contact } from "@/content/contact";
import { site } from "@/content/site";
import { FORMS_OPEN } from "@/lib/form";
import styles from "./contact.module.css";

export const metadata: Metadata = {
  title: "Contact",
  description: contact.text,
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  const { title, text } = FORMS_OPEN ? contact.form : contact.withoutForm;

  return (
    <>
      <PageHero badge={contact.badge} title={contact.title} text={contact.text} />

      <section className={`container ${styles.columns}`}>
        <div className={styles.formCard}>
          <h2>{title}</h2>
          <p>{text}</p>
          {FORMS_OPEN ? (
            <SendForm
              action="/api/dream-trillions/contact"
              button="Send Message"
              success="Thank you. Your message has been sent, and our team will reply soon."
            >
              <Field name="name" label="Full Name" maxLength={100} autoComplete="name" required />
              <Field name="companyName" label="Company Name" autoComplete="organization" />
              <Field name="email" label="Email Address" type="email" autoComplete="email" required />
              <Field name="phone" label="Phone Number" type="tel" autoComplete="tel" />
              <Field name="subject" label="Subject" required wide />
              <Field name="message" label="Message" required wide>
                <textarea id="message" name="message" maxLength={5000} required />
              </Field>
            </SendForm>
          ) : (
            <DirectContact />
          )}
        </div>

        <aside className={styles.details}>
          <h2>{FORMS_OPEN ? "Contact details" : "Our offices"}</h2>
          <ul>
            {FORMS_OPEN && (
              <>
                <li>
                  <FaPhone aria-hidden />
                  <a href={site.phone.href}>{site.phone.label}</a>
                </li>
                <li>
                  <FaEnvelope aria-hidden />
                  <a href={site.email.href}>{site.email.label}</a>
                </li>
              </>
            )}
            {site.offices.map(({ name, street, city }) => (
              <li key={name} className={styles.office}>
                <FaLocationDot aria-hidden />
                <div>
                  {name}
                  <address>
                    {street}, {city}
                  </address>
                </div>
              </li>
            ))}
          </ul>
          <Link href="/book-a-call" className={`button ${styles.book}`}>
            Book a call
          </Link>
          {contact.topics.map(({ title, text }) => (
            <div key={title} className={styles.topic}>
              <h3>{title}</h3>
              <p>{text}</p>
            </div>
          ))}
        </aside>
      </section>
    </>
  );
}
