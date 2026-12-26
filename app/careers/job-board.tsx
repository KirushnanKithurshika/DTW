"use client";

import { useState } from "react";
import { FaClock, FaLocationDot } from "react-icons/fa6";
import { DirectContact } from "@/components/direct-contact";
import { Field } from "@/components/field";
import { SendForm } from "@/components/send-form";
import { careers, jobs } from "@/content/careers";
import { FORMS_OPEN, MAX_UPLOAD_MB } from "@/lib/form";
import styles from "./careers.module.css";

/** The open positions and the application form. "Apply" picks the job in the form. */
export function JobBoard() {
  const [position, setPosition] = useState(
    jobs.length === 1 ? jobs[0].title : "",
  );

  return (
    <div className={`container ${styles.board}`}>
      <section id="positions">
        <h2>{careers.positions.title}</h2>
        <p>{jobs.length ? careers.positions.text : careers.positions.empty}</p>
        <ul className={styles.jobs}>
          {jobs.map((job) => (
            <li key={job.title}>
              <div>
                <h3>{job.title}</h3>
                <p>
                  <FaClock aria-hidden />
                  {job.type}
                </p>
                <p>
                  <FaLocationDot aria-hidden />
                  {job.location}
                </p>
                <a
                  href="#apply"
                  className="button"
                  onClick={() => setPosition(job.title)}
                >
                  Apply
                </a>
              </div>
              <div>
                <h4>Requirements</h4>
                <ul>
                  {job.requirements.map((requirement) => (
                    <li key={requirement}>{requirement}</li>
                  ))}
                </ul>
              </div>
            </li>
          ))}
        </ul>
      </section>

      {jobs.length > 0 && (
        <section id="apply" className={styles.apply}>
          <h2>{careers.apply.title}</h2>
          <p>{FORMS_OPEN ? careers.apply.text : careers.apply.withoutForm}</p>
          {FORMS_OPEN ? (
            <SendForm
              action="/api/dream-trillions/job-applications"
              button="Submit Application"
              success="Thank you. Your application has been sent."
            >
              <Field name="name" label="Name" maxLength={100} autoComplete="name" required />
              <Field name="phone" label="Phone" type="tel" autoComplete="tel" required />
              <Field name="email" label="Email" type="email" autoComplete="email" required />
              <Field name="position" label="Position" required>
                <select
                  id="position"
                  name="position"
                  value={position}
                  onChange={(event) => setPosition(event.target.value)}
                  required
                >
                  <option value="">Choose a position</option>
                  {jobs.map((job) => (
                    <option key={job.title}>{job.title}</option>
                  ))}
                </select>
              </Field>
              <Field
                name="availability"
                label="Availability"
                placeholder="Immediate, or in 2 weeks"
                required
              />
              <fieldset className={styles.contactBy}>
                <legend>
                  Preferred contact <span>(optional)</span>
                </legend>
                {["Phone", "Email"].map((option) => (
                  <label key={option}>
                    <input type="checkbox" name="preferredContact" value={option} />
                    {option}
                  </label>
                ))}
              </fieldset>
              <Field
                name="resume"
                label="Resume"
                type="file"
                accept=".pdf,.doc,.docx"
                hint={`PDF or Word. Both files together can be up to ${MAX_UPLOAD_MB} MB.`}
                required
              />
              <Field
                name="coverLetter"
                label="Cover letter"
                type="file"
                accept=".pdf,.doc,.docx"
              />
            </SendForm>
          ) : (
            <DirectContact subject={`Job application: ${position || "open position"}`} />
          )}
        </section>
      )}
    </div>
  );
}
