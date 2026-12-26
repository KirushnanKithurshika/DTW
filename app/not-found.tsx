import type { Metadata } from "next";
import Link from "next/link";
import styles from "./not-found.module.css";

export const metadata: Metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <section className={`container ${styles.section}`}>
      <h1>We can’t find that page</h1>
      <p>It may have moved, or the address may have a typing mistake.</p>
      <Link href="/" className="button">
        Go to the home page
      </Link>
    </section>
  );
}
