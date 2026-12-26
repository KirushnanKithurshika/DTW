import Link from "next/link";
import { FaArrowRight } from "react-icons/fa6";
import { services } from "@/content/services";
import styles from "./service-grid.module.css";

export function ServiceGrid() {
  return (
    <ul className={styles.grid}>
      {services.map(({ slug, title, description, icon: Icon }) => (
        <li key={slug} className={styles.card}>
          <span className={styles.icon}>
            <Icon aria-hidden />
          </span>
          <h3>
            <Link href={`/services/${slug}`}>{title}</Link>
          </h3>
          <p>{description}</p>
          <span className={styles.arrow}>
            <FaArrowRight aria-hidden />
          </span>
        </li>
      ))}
    </ul>
  );
}
