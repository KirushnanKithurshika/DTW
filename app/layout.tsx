import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { Footer } from "@/components/footer";
import { Header } from "@/components/header";
import { VisitorStatistics } from "@/components/visitor-statistics";
import { services } from "@/content/services";
import { site } from "@/content/site";
import "./globals.css";

const inter = localFont({
  src: "./fonts/inter-latin-variable.woff2",
  weight: "100 900",
  display: "swap",
  variable: "--font-inter",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.name} | Software, AI, Cloud & Renewable Energy Solutions`,
    template: `%s | ${site.name}`,
  },
  description: site.description,
  openGraph: {
    type: "website",
    siteName: site.name,
    locale: "en_LK",
  },
  // Proves to Google Search Console that this website is ours.
  verification: { google: process.env.GOOGLE_SITE_VERIFICATION },
};

export const viewport: Viewport = {
  themeColor: "#f8fbff",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  const serviceLinks = services.map(({ slug, title }) => ({
    label: title,
    href: `/services/${slug}`,
  }));

  return (
    <html lang="en" className={inter.variable} data-scroll-behavior="smooth">
      <body id="top">
        <a href="#main" className="skipLink">
          Skip to content
        </a>
        <Header serviceLinks={serviceLinks} />
        <main id="main">{children}</main>
        <Footer />
        <VisitorStatistics />
      </body>
    </html>
  );
}
