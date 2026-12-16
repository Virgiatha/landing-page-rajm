import Image from "next/image";
import { site } from "@/content/site";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function Projects() {
  const { projects } = site;

  return (
    <section id="projects" aria-labelledby="projects-heading" tabIndex={-1} className="scroll-mt-20 bg-white py-20 md:py-28">
      <Container className="reveal">
        <SectionHeading
          id="projects-heading"
          eyebrow={projects.eyebrow}
          title={projects.heading}
          description={projects.intro}
        />

        <ul className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-2">
          {projects.items.map((project, index) => (
            <li
              key={`${project.title}-${index}`}
              className="group overflow-hidden rounded-card border border-mist-200 bg-white shadow-soft transition-[transform,box-shadow,border-color] duration-300 ease-out motion-safe:hover:-translate-y-1 hover:border-brand-200 hover:shadow-lift"
            >
              <div className="relative aspect-8/5 overflow-hidden bg-mist-100">
                <Image
                  src={project.image}
                  alt={project.imageAlt}
                  fill
                  sizes="(min-width: 1024px) 380px, (min-width: 640px) 48vw, 100vw"
                  className="object-cover transition-transform duration-500 ease-out motion-safe:group-hover:scale-[1.03]"
                />
              </div>
              <div className="p-6">
                <h3 className="font-display text-lg font-bold text-ink-900">{project.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-500">{project.description}</p>
              </div>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
