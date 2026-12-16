import Image from "next/image";
import { site } from "@/content/site";
import { Container } from "@/components/ui/Container";
import { buttonVariants } from "@/components/ui/Button";

const highlightDots = ["bg-accent-500", "bg-brand-300", "bg-emerald-400"];

export function Hero() {
  return (
    <section id="home" aria-labelledby="hero-heading" className="relative isolate overflow-hidden">
      <Image
        src="/hero.jpg"
        alt={site.hero.imageAlt}
        fill
        priority
        fetchPriority="high"
        sizes="100vw"
        className="object-cover object-center"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-r from-brand-900/85 via-brand-900/55 to-brand-900/10"
      />
      <div
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-brand-900/50 to-transparent"
      />

      <Container className="relative flex min-h-[560px] flex-col justify-center py-20 md:min-h-[660px] md:py-28">
        <div className="max-w-2xl">
          <h1
            id="hero-heading"
            className="font-display text-4xl font-bold leading-tight tracking-tight text-white text-balance sm:text-5xl lg:text-6xl"
          >
            {site.hero.headline}
          </h1>
          <p className="mt-5 max-w-xl text-base leading-relaxed text-brand-50/90 sm:text-lg">
            {site.hero.description}
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a href={site.hero.primaryCta.href} className={buttonVariants({ size: "lg" })}>
              {site.hero.primaryCta.label}
            </a>
            <a
              href={site.hero.secondaryCta.href}
              className={buttonVariants({ variant: "secondary", size: "lg" })}
            >
              {site.hero.secondaryCta.label}
            </a>
          </div>

          <ul className="mt-10 flex flex-wrap gap-x-6 gap-y-3">
          </ul>
        </div>
      </Container>
    </section>
  );
}
