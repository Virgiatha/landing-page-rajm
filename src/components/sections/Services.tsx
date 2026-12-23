import { Route, Truck, Users, Wrench, Layers } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { site } from "@/content/site";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Card } from "@/components/ui/Card";
import { IconTile } from "@/components/ui/IconTile";

const icons: Record<string, LucideIcon> = {
  truck: Truck,
  route: Route,
  users: Users,
  wrench: Wrench,
};

export function Services() {
  const { services } = site;

  return (
    <section
      id="services"
      aria-labelledby="services-heading"
      tabIndex={-1}
      className="scroll-mt-20 md:scroll-mt-24"
    >
      <Container>
        <SectionHeading
          id="services-heading"
          eyebrow={services.eyebrow}
          icon={<Layers className="h-3 w-3" strokeWidth={2.2} />}
          title={services.heading}
          highlight={services.headingHighlight}
          description={services.intro}
        />

        <ul className="reveal mt-12 grid gap-6 md:grid-cols-3">
          {services.items.map((service) => {
            const Icon = icons[service.icon] ?? Truck;
            return (
              <Card as="li" key={service.title}>
                <IconTile>
                  <Icon aria-hidden="true" className="h-5 w-5" strokeWidth={1.5} />
                </IconTile>
                <h3 className="mt-4 text-balance font-display text-title font-medium text-on-surface">
                  {service.title}
                </h3>
                <p className="mt-2 max-w-[46ch] text-pretty text-body text-on-surface-variant">
                  {service.description}
                </p>
              </Card>
            );
          })}
        </ul>
      </Container>
    </section>
  );
}
