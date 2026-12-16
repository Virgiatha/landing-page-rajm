import { BadgeCheck, Clock, HeartHandshake, ShieldCheck, Wrench } from "lucide-react";
import { site } from "@/content/site";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";

const icons = {
  shield: ShieldCheck,
  clock: Clock,
  wrench: Wrench,
  heart: HeartHandshake,
  badge: BadgeCheck,
};

export function WhyChooseUs() {
  const { whyUs } = site;

  return (
    <section id="why-us" aria-labelledby="why-us-heading" className="scroll-mt-20 bg-brand-700 py-20 md:py-28">
      <Container className="reveal">
        <SectionHeading
          id="why-us-heading"
          eyebrow={whyUs.eyebrow}
          title={whyUs.heading}
          description={whyUs.intro}
          tone="dark"
        />

        <ul className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {whyUs.reasons.map((reason) => {
            const Icon = icons[reason.icon];
            return (
              <li
                key={reason.title}
                className="rounded-card border border-white/15 bg-white/[0.08] p-6 backdrop-blur-sm transition-colors duration-300 hover:bg-white/[0.14]"
              >
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-lg bg-white/15 text-white">
                  <Icon aria-hidden="true" className="h-5 w-5" />
                </span>
                <h3 className="mt-4 font-display text-lg font-bold text-white">{reason.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-brand-50/85">{reason.description}</p>
              </li>
            );
          })}
        </ul>

        <dl className="mt-12 grid gap-4 border-t border-white/15 pt-8 sm:grid-cols-3">
          {whyUs.stats.map((stat) => (
            <div key={stat.label}>
              <dt className="text-sm font-medium text-brand-100/80">{stat.label}</dt>
              <dd className="mt-1 font-display text-2xl font-bold text-white sm:text-3xl">{stat.value}</dd>
            </div>
          ))}
        </dl>
      </Container>
    </section>
  );
}
