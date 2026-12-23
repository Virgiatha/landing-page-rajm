import { BadgeCheck, Clock, HeartHandshake, ShieldCheck, Shield } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { site } from "@/content/site";
import { cn } from "@/lib/cn";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Card } from "@/components/ui/Card";
import { IconTile } from "@/components/ui/IconTile";
import { StatValue } from "@/components/ui/StatValue";

const icons: Record<string, LucideIcon> = {
  shield: ShieldCheck,
  clock: Clock,
  heart: HeartHandshake,
  badge: BadgeCheck,
};

const cellBorders = [
  "border-b border-hairline md:border-r",
  "border-b border-hairline",
  "border-b border-hairline md:border-b-0 md:border-r",
  "",
];

export function WhyChooseUs() {
  const { whyUs } = site;
  const visibleStats = whyUs.stats.filter((stat) => !stat.value.includes("[ISI:"));

  return (
    <section
      id="why-us"
      aria-labelledby="why-us-heading"
      tabIndex={-1}
      className="scroll-mt-20 md:scroll-mt-24"
    >
      <Container>
        <SectionHeading
          id="why-us-heading"
          eyebrow={whyUs.eyebrow}
          icon={<Shield className="h-3 w-3" strokeWidth={2.2} />}
          title={whyUs.heading}
          highlight={whyUs.headingHighlight}
          description={whyUs.intro}
        />

        <Card padded={false} className="reveal mt-12">
          <ul className="grid md:grid-cols-2">
            {whyUs.reasons.map((reason, index) => {
              const Icon = icons[reason.icon] ?? ShieldCheck;
              return (
                <li key={reason.title} className={cn("p-6 md:p-8", cellBorders[index] ?? "")}>
                  <IconTile>
                    <Icon aria-hidden="true" className="h-5 w-5" strokeWidth={1.5} />
                  </IconTile>
                  <h3 className="mt-4 text-balance font-display text-title-sm font-semibold text-on-surface">
                    {reason.title}
                  </h3>
                  <p className="mt-2 max-w-[46ch] text-pretty text-body text-on-surface-variant">
                    {reason.description}
                  </p>
                </li>
              );
            })}
          </ul>

          {visibleStats.length > 0 ? (
            <dl className="grid gap-6 border-t border-hairline p-6 md:grid-cols-3 md:p-8">
              {visibleStats.map((stat) => (
                <div key={stat.label}>
                  <dt className="text-label font-medium text-on-surface-variant">{stat.label}</dt>
                  <dd className="tabular mt-1 font-sans text-figure font-semibold text-on-surface">
                    <StatValue value={stat.value} />
                  </dd>
                </div>
              ))}
            </dl>
          ) : null}
        </Card>
      </Container>
    </section>
  );
}
