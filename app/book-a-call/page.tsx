import type { Metadata } from "next";
import { DirectContact } from "@/components/direct-contact";
import { Field } from "@/components/field";
import { PageHero } from "@/components/page-hero";
import { SendForm } from "@/components/send-form";
import { booking } from "@/content/booking";
import { site } from "@/content/site";
import { FORMS_OPEN } from "@/lib/form";
import styles from "./book-a-call.module.css";
import { DateInput } from "./date-input";

const text = FORMS_OPEN ? booking.text : booking.withoutForm.text;

export const metadata: Metadata = {
  title: "Book a Call",
  description: text,
  alternates: { canonical: "/book-a-call" },
};

export default function BookACallPage() {
  return (
    <>
      <PageHero badge={booking.badge} title={booking.title} text={text} />

      <section className={`container ${styles.card}`} aria-label="Book a call">
        {FORMS_OPEN ? (
          <>
            <SendForm
              action="/api/dream-trillions/call-bookings"
              button="Request a Call"
              success="Thank you. We have your request and will confirm the time with you."
            >
              <Field name="name" label="Name" maxLength={100} autoComplete="name" required />
              <Field name="phone" label="Phone number to call" type="tel" autoComplete="tel" required />
              <Field name="email" label="Email" type="email" autoComplete="email" required wide />
              <Field name="date" label="Day" required>
                <DateInput />
              </Field>
              <Field name="time" label={`Time of day (${booking.timeZone})`} required>
                <select id="time" name="time" defaultValue="" required>
                  <option value="">Choose a time</option>
                  {booking.times.map((time) => (
                    <option key={time}>{time}</option>
                  ))}
                </select>
              </Field>
              <Field name="topic" label="What would you like to talk about?" wide>
                <textarea id="topic" name="topic" maxLength={2000} />
              </Field>
            </SendForm>
            <p className={styles.now}>
              Prefer to talk now? Call{" "}
              <a href={site.phone.href}>{site.phone.label}</a>.
            </p>
          </>
        ) : (
          <div className={styles.direct}>
            <DirectContact subject={booking.withoutForm.subject} />
          </div>
        )}
      </section>
    </>
  );
}
