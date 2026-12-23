import type { Metadata, Viewport } from "next";
import { Figtree, Inter } from "next/font/google";
import "./globals.css";
import { site } from "@/content/site";

const figtree = Figtree({
  variable: "--font-figtree",
  subsets: ["latin"],
  display: "swap",
  weight: ["500", "600"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
  weight: ["400", "500", "600"],
});

// TODO: isi site.seo.url dengan domain produksi; fallback ini hanya agar metadata valid.
const metadataBase = new URL(
  /^https?:\/\//.test(site.seo.url) ? site.seo.url : "https://rajm.invalid",
);

export const metadata: Metadata = {
  metadataBase,
  title: {
    default: site.seo.title,
    template: site.seo.titleTemplate,
  },
  description: site.seo.description,
  keywords: site.seo.keywords,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: site.seo.locale,
    siteName: site.seo.siteName,
    title: site.seo.title,
    description: site.seo.description,
    url: "/",
  },
  twitter: {
    card: "summary_large_image",
    title: site.seo.title,
    description: site.seo.description,
  },
  icons: {
    icon: "/logo-rajm.svg",
    apple: "/logo-rajm.svg",
  },
};

export const viewport: Viewport = {
  themeColor: "#FCFCFE",
  colorScheme: "light",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="id" className={`${figtree.variable} ${inter.variable} h-full`}>
      <body className="flex min-h-full flex-col bg-surface font-sans text-body text-on-surface antialiased">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:inline-flex focus:min-h-11 focus:items-center focus:rounded-pill focus:bg-surface-card focus:px-5 focus:text-button focus:text-on-surface focus:shadow-float focus:outline-2 focus:outline-offset-2 focus:outline-primary"
        >
          Skip to Content
        </a>
        {children}
      </body>
    </html>
  );
}
