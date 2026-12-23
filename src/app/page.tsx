import { site } from "@/content/site";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Hero } from "@/components/sections/Hero";
import { About } from "@/components/sections/About";
import { Services } from "@/components/sections/Services";
import { Projects } from "@/components/sections/Projects";
import { WhyChooseUs } from "@/components/sections/WhyChooseUs";
import { Contact } from "@/components/sections/Contact";

export default function Home() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: site.company.name,
    alternateName: site.company.shortName,
    description: site.seo.description,
    url: /^https?:\/\//.test(site.seo.url) ? site.seo.url : undefined,
    logo: "/logo-rajm.svg",
    address: {
      "@type": "PostalAddress",
      streetAddress: "Jl. Ahmad Yani",
      addressLocality: "Kabupaten Tanah Laut",
      addressRegion: "Kalimantan Selatan",
      addressCountry: "ID",
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />
      <Navbar />
      <main
        id="main"
        className="flex flex-1 flex-col gap-16 pb-14 md:gap-20 md:pb-[72px] lg:gap-24 lg:pb-20"
      >
        <Hero />
        <About />
        <Services />
        <Projects />
        <WhyChooseUs />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
