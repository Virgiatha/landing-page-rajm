import {
  Building2,
  Check,
  Clock,
  Eye,
  HeartHandshake,
  History,
  Scale,
  ShieldCheck,
  Target,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { site } from "@/content/site";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Card } from "@/components/ui/Card";
import { IconTile } from "@/components/ui/IconTile";

const valueIcons: Record<string, LucideIcon> = {
  Keselamatan: ShieldCheck,
  Integritas: Scale,
  Ketepatan: Clock,
  Kepedulian: HeartHandshake,
};

export function About() {
  const { about } = site;

  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      tabIndex={-1}
      className="scroll-mt-20 md:scroll-mt-24"
    >
      <Container>
        <SectionHeading
          id="about-heading"
          eyebrow={about.eyebrow}
          icon={<Building2 className="h-3 w-3" strokeWidth={2.2} />}
          title={about.heading}
          highlight={about.headingHighlight}
          description={about.intro}
        />

        <div className="reveal mt-12 grid gap-6 lg:grid-cols-12">
          <Card as="article" className="lg:col-span-5">
            <IconTile>
              <History aria-hidden="true" className="h-5 w-5" strokeWidth={1.5} />
            </IconTile>
            <h3 className="mt-4 text-balance font-display text-title font-medium text-on-surface">
              {about.historyHeading}
            </h3>
            <ol className="relative mt-6 space-y-6 border-l border-hairline-strong pl-5">
              {about.history.map((item) => (
                <li key={`${item.year}-${item.event}`} className="relative">
                  <span
                    aria-hidden="true"
                    className="absolute -left-[25px] top-1.5 h-2.5 w-2.5 rounded-pill border-2 border-primary bg-surface-card"
                  />
                  <p className="tabular text-label font-medium text-primary">{item.year}</p>
                  <p className="mt-1 text-pretty text-body text-on-surface-variant">{item.event}</p>
                </li>
              ))}
            </ol>
          </Card>

          <div className="grid gap-6 md:grid-cols-2 lg:col-span-7">
            <Card as="article">
              <IconTile>
                <Eye aria-hidden="true" className="h-5 w-5" strokeWidth={1.5} />
              </IconTile>
              <h3 className="mt-4 text-balance font-display text-title font-medium text-on-surface">
                {about.visionHeading}
              </h3>
              <p className="mt-3 text-pretty text-body text-on-surface-variant">{about.vision}</p>
            </Card>

            <Card as="article">
              <IconTile>
                <Target aria-hidden="true" className="h-5 w-5" strokeWidth={1.5} />
              </IconTile>
              <h3 className="mt-4 text-balance font-display text-title font-medium text-on-surface">
                {about.missionHeading}
              </h3>
              <ul className="mt-3 space-y-3">
                {about.mission.map((item) => (
                  <li key={item} className="flex gap-2.5 text-pretty text-body text-on-surface-variant">
                    <Check
                      aria-hidden="true"
                      className="mt-1 h-4 w-4 shrink-0 text-primary"
                      strokeWidth={2}
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </Card>
          </div>
        </div>

        <div className="reveal mt-12">
          <h3 className="text-balance text-center font-display text-title font-medium text-on-surface">
            {about.valuesHeading}
          </h3>
          <ul className="mt-6 grid gap-6 md:grid-cols-2">
            {about.values.map((value) => {
              const Icon = valueIcons[value.title] ?? ShieldCheck;
              return (
                <Card as="li" key={value.title}>
                  <IconTile>
                    <Icon aria-hidden="true" className="h-5 w-5" strokeWidth={1.5} />
                  </IconTile>
                  <h4 className="mt-4 font-display text-title-sm font-semibold text-on-surface">
                    {value.title}
                  </h4>
                  <p className="mt-2 text-pretty text-body text-on-surface-variant">
                    {value.description}
                  </p>
                </Card>
              );
            })}
          </ul>
        </div>
      </Container>
    </section>
  );
}
