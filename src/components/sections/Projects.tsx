import Image from "next/image";
import { Map } from "lucide-react";
import { site } from "@/content/site";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Card } from "@/components/ui/Card";

export function Projects() {
  const { projects } = site;

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      tabIndex={-1}
      className="scroll-mt-20 md:scroll-mt-24"
    >
      <Container>
        <SectionHeading
          id="projects-heading"
          eyebrow={projects.eyebrow}
          icon={<Map className="h-3 w-3" strokeWidth={2.2} />}
          title={projects.heading}
          highlight={projects.headingHighlight}
          description={projects.intro}
        />

        <ul className="reveal mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
          {projects.items.map((project, index) => (
            <Card as="li" key={`${project.title}-${index}`}>
              <div className="overflow-hidden rounded-md border border-hairline">
                <Image
                  src={project.image}
                  alt={project.imageAlt}
                  width={800}
                  height={500}
                  sizes="(min-width: 1024px) 560px, (min-width: 768px) 45vw, 100vw"
                  className="aspect-[8/5] h-auto w-full object-cover"
                />
              </div>
              <h3 className="mt-5 text-balance font-display text-title font-medium text-on-surface">
                {project.title}
              </h3>
              <p className="mt-2 text-pretty text-body text-on-surface-variant">
                {project.description}
              </p>
            </Card>
          ))}
        </ul>
      </Container>
    </section>
  );
}
