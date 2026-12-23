import Image from "next/image";
import { Check, Truck } from "lucide-react";
import { site } from "@/content/site";
import { Container } from "@/components/ui/Container";
import { LabelPill } from "@/components/ui/LabelPill";
import { Button } from "@/components/ui/Button";

export function Hero() {
  const { hero } = site;

  return (
    <section id="home" aria-labelledby="hero-heading" tabIndex={-1} className="relative scroll-mt-20 md:scroll-mt-24">
      <div className="hero-panel relative isolate w-full overflow-hidden bg-linear-to-b from-sky-top via-sky to-sky-low">
        <Image
          src="/hero.jpg"
          alt={hero.imageAlt}
          fill
          priority
          fetchPriority="high"
          sizes="100vw"
          className="hero-photo object-cover"
        />
        <div aria-hidden="true" className="hero-scrim absolute inset-0" />

        <Container className="relative z-10 flex min-h-[clamp(640px,100svh,900px)] flex-col items-center justify-center pb-16 pt-24 text-center md:pb-20 md:pt-28">
          <div className="reveal flex w-full max-w-[880px] flex-col items-center">

            <h1
              id="hero-heading"
              className="mt-5 text-balance font-display text-display font-medium text-on-sky"
            >
              {hero.headline}
            </h1>

            <p className="mt-6 max-w-[560px] text-pretty text-body-lg text-on-sky-variant">
              {hero.description}
            </p>

            <div className="mt-8 flex w-full max-w-[320px] flex-col gap-3 min-[600px]:max-w-none min-[600px]:flex-row min-[600px]:justify-center">
              <Button
                href={hero.primaryCta.href}
                variant="primary"
                tone="sky"
                className="w-full min-[600px]:w-auto"
              >
                {hero.primaryCta.label}
              </Button>
              <Button
                href={hero.secondaryCta.href}
                variant="secondary"
                tone="sky"
                className="w-full min-[600px]:w-auto"
              >
                {hero.secondaryCta.label}
              </Button>
            </div>
          </div>
        </Container>
      </div>
    </section>
  );
}
