import { Route, Truck, Users, Wrench } from "lucide-react";
import { site } from "@/content/site";
import { Container } from "@/components/ui/Container";
import { Card } from "@/components/ui/Card";
import { SectionHeading } from "@/components/ui/SectionHeading";

const icons = {
  truck: Truck,
  route: Route,
  users: Users,
  wrench: Wrench,
};

export function Services() {
  const { services } = site;

  return (
    <section id="services" aria-labelledby="services-heading" className="scroll-mt-20 bg-mist-50 py-20 md:py-28">
      <Container className="reveal">
        <SectionHeading
          id="services-heading"
          eyebrow={services.eyebrow}
          title={services.heading}
          description={services.intro}
        />

        <ul className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {services.items.map((service) => {
            const Icon = icons[service.icon];
            return (
              <Card as="li" key={service.title} className="flex flex-col">
                <span className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-brand-50 text-brand-700">
                  <Icon aria-hidden="true" className="h-6 w-6" />
                </span>
                <h3 className="mt-5 font-display text-lg font-bold text-ink-900">{service.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-500">{service.description}</p>
              </Card>
            );
          })}
        </ul>
      </Container>
    </section>
  );
}
