import type { ReactNode } from "react";
import { BrandMark } from "@/components/brand-mark";
import styles from "./page-hero.module.css";

type Props = {
  badge: string;
  title: string;
  text: string;
  children?: ReactNode;
};

/** The white card at the top of every page except the home page. */
export function PageHero({ badge, title, text, children }: Props) {
  return (
    <section className={styles.hero}>
      <div className={styles.marks}>
        <BrandMark />
        <BrandMark />
      </div>
      <div className={`container ${styles.card}`}>
        <p className="badge">{badge}</p>
        <h1>{title}</h1>
        <p className={styles.text}>{text}</p>
        {children}
      </div>
    </section>
  );
}
