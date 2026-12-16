import { CheckCircle2 } from "lucide-react";
import { site } from "@/content/site";
import { Container } from "@/components/ui/Container";
import { Card } from "@/components/ui/Card";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function About() {
  const { about } = site;

  return (
    <section id="about" aria-labelledby="about-heading" tabIndex={-1} className="scroll-mt-20 bg-white py-20 md:py-28">
      <Container className="reveal">
        <SectionHeading
          id="about-heading"
          eyebrow={about.eyebrow}
          title={about.heading}
          description={about.intro}
        />

        <div className="mt-14 grid gap-6 lg:grid-cols-[1.1fr_1fr]">
          <div className="rounded-card border border-mist-200 bg-mist-50 p-8">
            <h3 className="font-display text-xl font-bold text-ink-900">{about.historyHeading}</h3>
            <ol className="mt-6 space-y-5 border-l border-brand-200 pl-5">
              {about.history.map((item) => (
                <li key={`${item.year}-${item.event}`} className="relative">
                  <span
                    aria-hidden="true"
                    className="absolute -left-6.75 top-1.5 h-3 w-3 rounded-full border-2 border-white bg-brand-700"
                  />
                  <p className="text-sm font-semibold text-brand-700">{item.year}</p>
                  <p className="mt-1 text-sm leading-relaxed text-ink-500">{item.event}</p>
                </li>
              ))}
            </ol>
          </div>

          <div className="grid gap-6">
            <Card className="hover:translate-y-0">
              <h3 className="font-display text-xl font-bold text-ink-900">{about.visionHeading}</h3>
              <p className="mt-3 text-sm leading-relaxed text-ink-500">{about.vision}</p>
            </Card>
            <Card className="hover:translate-y-0">
              <h3 className="font-display text-xl font-bold text-ink-900">{about.missionHeading}</h3>
              <ul className="mt-3 space-y-2">
                {about.mission.map((item) => (
                  <li key={item} className="flex gap-2 text-sm leading-relaxed text-ink-500">
                    <CheckCircle2 aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 text-brand-600" />
                    {item}
                  </li>
                ))}
              </ul>
            </Card>
          </div>
        </div>

        <h3 className="mt-14 font-display text-xl font-bold text-ink-900">{about.valuesHeading}</h3>
        <ul className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {about.values.map((value) => (
            <li key={value.title} className="rounded-xl border border-mist-200 bg-white p-5">
              <h3 className="font-semibold text-ink-900">{value.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-500">{value.description}</p>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
