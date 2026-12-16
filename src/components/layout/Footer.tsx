import Image from "next/image";
import { site } from "@/content/site";
import { Container } from "@/components/ui/Container";
import { FacebookIcon, InstagramIcon } from "@/components/ui/SocialIcons";

const socialIcons = {
  instagram: InstagramIcon,
  facebook: FacebookIcon,
};

async function getCurrentYear() {
  "use cache";
  return new Date().getFullYear();
}

export async function Footer() {
  const year = await getCurrentYear();

  return (
    <footer className="border-t border-mist-200 bg-mist-50">
      <Container className="grid gap-10 py-14 md:grid-cols-[1.4fr_1fr_1fr] md:py-16">
        <div>
          <a href="#home" aria-label={site.company.name} className="inline-flex">
            <Image
              src="/logo-rajm.svg"
              alt={site.company.name}
              width={1130}
              height={310}
              className="h-10 w-auto"
            />
          </a>
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-ink-500">{site.footer.description}</p>
          <div className="mt-5 flex gap-2">
            {site.contactInfo.socials.map((social) => {
              const Icon = socialIcons[social.icon];
              return (
                <a
                  key={social.label}
                  href={social.href}
                  aria-label={social.label}
                  className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-mist-200 bg-white text-ink-600 transition-colors hover:border-brand-300 hover:text-brand-700"
                >
                  <Icon aria-hidden="true" className="h-5 w-5" />
                </a>
              );
            })}
          </div>
        </div>

        <nav aria-label="Footer">
          <h2 className="text-sm font-semibold uppercase tracking-[0.14em] text-ink-800">
            {site.footer.navigationHeading}
          </h2>
          <ul className="mt-4 space-y-2">
            {site.nav.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  className="inline-flex min-h-11 items-center text-sm text-ink-500 transition-colors hover:text-brand-700"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h2 className="text-sm font-semibold uppercase tracking-[0.14em] text-ink-800">
            {site.footer.contactHeading}
          </h2>
          <ul className="mt-4 space-y-2 text-sm text-ink-500">
            <li>{site.contactInfo.address}</li>
            <li>{site.contactInfo.phone}</li>
            <li>{site.contactInfo.email}</li>
            <li>{site.contactInfo.officeHours}</li>
          </ul>
        </div>
      </Container>

      <div className="border-t border-mist-200">
        <Container className="py-6">
          <p className="text-xs text-ink-500">
            © {year} {site.footer.copyright}
          </p>
        </Container>
      </div>
    </footer>
  );
}
