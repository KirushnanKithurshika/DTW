import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { ContactCta } from "@/components/contact-cta";
import { PageHero } from "@/components/page-hero";
import { team, teamPage } from "@/content/team";
import styles from "./team.module.css";

export const metadata: Metadata = {
  title: "Our Team",
  description: teamPage.text,
  alternates: { canonical: "/team" },
};

export default function TeamPage() {
  if (team.length === 0) notFound();

  return (
    <>
      <PageHero badge={teamPage.badge} title={teamPage.title} text={teamPage.text} />
      <ul className={`container ${styles.people}`}>
        {team.map(({ name, role, photo, about }) => (
          <li key={name}>
            <div className={styles.photo}>
              <Image src={photo} alt={name} fill sizes="260px" />
            </div>
            <h2>{name}</h2>
            <p className={styles.role}>{role}</p>
            {about && <p>{about}</p>}
          </li>
        ))}
      </ul>
      <ContactCta />
    </>
  );
}
