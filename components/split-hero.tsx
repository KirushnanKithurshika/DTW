import type { ReactNode } from "react";
import styles from "./split-hero.module.css";

type Props = {
  /** The line above the title: a badge or a back link. */
  top: ReactNode;
  title: string;
  text: string;
  action: ReactNode;
  picture: ReactNode;
};

/** The top of a page with the text on one side and a picture on the other. */
export function SplitHero({ top, title, text, action, picture }: Props) {
  return (
    <section className={styles.hero}>
      <div className={`container ${styles.card}`}>
        <div>
          {top}
          <h1>{title}</h1>
          <p className={styles.text}>{text}</p>
          {action}
        </div>
        {picture}
      </div>
    </section>
  );
}
