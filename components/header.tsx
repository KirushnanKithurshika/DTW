"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { FaChevronDown } from "react-icons/fa6";
import { navigation, site } from "@/content/site";
import styles from "./header.module.css";

type Props = {
  serviceLinks: { label: string; href: string }[];
};

export function Header({ serviceLinks }: Props) {
  const pathname = usePathname();
  const headerRef = useRef<HTMLElement>(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);

  const closeAll = () => {
    setMenuOpen(false);
    setServicesOpen(false);
  };

  useEffect(() => {
    const onPointerDown = (event: PointerEvent) => {
      if (!headerRef.current?.contains(event.target as Node)) closeAll();
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") closeAll();
    };
    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, []);

  const isCurrent = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <header className={styles.header} ref={headerRef}>
      <Link href="/" className={styles.logo} onClick={closeAll}>
        <Image
          src="/images/logo.png"
          alt={`${site.name} home`}
          width={1000}
          height={226}
          sizes="220px"
          loading="eager"
        />
      </Link>

      <button
        type="button"
        className={styles.menuButton}
        aria-expanded={menuOpen}
        aria-controls="main-menu"
        aria-label="Menu"
        onClick={() => setMenuOpen(!menuOpen)}
      >
        <span />
        <span />
        <span />
      </button>

      <nav
        id="main-menu"
        className={styles.menu}
        data-open={menuOpen}
        aria-label="Main"
      >
        <ul className={styles.links}>
          {navigation.map(({ label, href }) => {
            const link = (
              <Link
                href={href}
                className={styles.link}
                aria-current={isCurrent(href) ? "page" : undefined}
                onClick={closeAll}
              >
                {label}
              </Link>
            );

            if (href !== "/services") return <li key={href}>{link}</li>;

            return (
              <li key={href} className={styles.withList}>
                {link}
                <button
                  type="button"
                  className={styles.listButton}
                  aria-expanded={servicesOpen}
                  aria-controls="services-menu"
                  aria-label="Show all services"
                  onClick={() => setServicesOpen(!servicesOpen)}
                >
                  <FaChevronDown aria-hidden />
                </button>
                <ul
                  id="services-menu"
                  className={styles.list}
                  data-open={servicesOpen}
                >
                  {serviceLinks.map((service) => (
                    <li key={service.href}>
                      <Link href={service.href} onClick={closeAll}>
                        {service.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </li>
            );
          })}
        </ul>
        <Link
          href="/contact"
          className={`button ${styles.contact}`}
          onClick={closeAll}
        >
          Get in touch
        </Link>
      </nav>
    </header>
  );
}
