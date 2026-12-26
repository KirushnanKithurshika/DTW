import type { Metadata } from "next";
import { FaArrowDown } from "react-icons/fa6";
import { SplitHero } from "@/components/split-hero";
import { careers } from "@/content/careers";
import styles from "./careers.module.css";
import { JobBoard } from "./job-board";

export const metadata: Metadata = {
  title: "Careers",
  description: careers.text,
  alternates: { canonical: "/careers" },
};

export default function CareersPage() {
  return (
    <>
      <SplitHero
        top={<p className="badge">{careers.badge}</p>}
        title={careers.title}
        text={careers.text}
        action={
          <a href="#positions" className="button">
            See open positions
            <FaArrowDown aria-hidden />
          </a>
        }
        picture={
          <ul className={styles.fields} aria-label="Fields we work in">
            {careers.fields.map((field) => (
              <li key={field}>{field}</li>
            ))}
          </ul>
        }
      />
      <JobBoard />
    </>
  );
}
