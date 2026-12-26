"use client";

import { useRouter } from "next/navigation";
import { useEffect } from "react";

/** Old first part of the address, and the new page it leads to. */
const newAddresses: Record<string, string> = {
  about: "/about",
  services: "/services",
  portfolio: "/case-studies",
  projects: "/case-studies",
  careers: "/careers",
  contact: "/contact",
};

/**
 * Pages of the previous website had addresses such as /#/careers.
 * This sends old links and bookmarks to the matching new page.
 */
export function OldAddressRedirect() {
  const router = useRouter();

  useEffect(() => {
    const oldPage = window.location.hash.match(/^#\/([a-z]+)/)?.[1];
    const newAddress = oldPage && newAddresses[oldPage];
    if (newAddress) router.replace(newAddress);
  }, [router]);

  return null;
}
