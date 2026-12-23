import Image from "next/image";
import { ArrowUp } from "lucide-react";
import { site } from "@/content/site";
import { Container } from "@/components/ui/Container";
import { SocialLinks } from "@/components/ui/SocialLinks";
import { mailtoHref} from "@/lib/links";

async function getCurrentYear() {
  "use cache";
  return new Date().getFullYear();
}

const footerLink =
  "footer-link break-words text-body focus-visible:rounded-xs focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary";

export async function Footer() {
  const year = await getCurrentYear();
  const emailUrl = mailtoHref(site.contactInfo.email);

  return (
    <footer className="bg-surface">
      <Container>
        <div className="grid grid-cols-2 gap-x-6 gap-y-10 md:grid-cols-12 md:gap-8">
          <div className="col-span-1 min-w-0 md:col-span-4">
            <a
              href="#home"
              aria-label={site.company.name}
              className="inline-flex min-h-11 items-center rounded-xs focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
            >
              <Image
                src="/logo-rajm.svg"
                alt={site.company.name}
                width={1130}
                height={310}
                className="h-10 w-auto md:h-11"
              />
            </a>
            <p className="mt-3 max-w-[34ch] text-pretty text-caption text-on-surface-variant">
              {site.footer.description}
            </p>
            <SocialLinks socials={site.contactInfo.socials} variant="icons" className="mt-4" />
          </div>

          <div className="col-span-1 flex min-w-0 flex-col gap-10 md:col-span-8 md:grid md:grid-cols-2 md:gap-8">
            <nav aria-label="Footer">
              <h2 className="text-label font-medium text-on-surface">{site.footer.navigationHeading}</h2>
              <ul className="mt-2">
                {site.nav.map((item) => (
                  <li key={item.href}>
                    <a href={item.href} className={footerLink}>
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>

            <div>
              <h2 className="text-label font-medium text-on-surface">{site.footer.contactHeading}</h2>
              <ul className="mt-2 text-body text-on-surface-variant">
                <li className="py-1.5 break-words">{site.contactInfo.address}</li>
                <li>
                  {emailUrl ? (
                    <a href={emailUrl} className={footerLink}>
                      {site.contactInfo.email}
                    </a>
                  ) : (
                    <span className="flex min-h-11 items-center break-words">{site.contactInfo.email}</span>
                  )}
                </li>
                <li className="py-1.5 break-words">{site.contactInfo.officeHours}</li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-12 border-t border-hairline pt-4 pb-4">
          <div className="flex flex-col items-center gap-1 text-center text-caption text-on-surface-variant md:flex-row md:justify-between md:text-left">
            <p>
              © {year} {site.footer.copyright}
            </p>
            <a
              href="#home"
              className="inline-flex min-h-11 items-center gap-1.5 rounded-xs text-caption font-medium text-primary transition-colors duration-160 ease-system hover:text-primary-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary active:text-primary-pressed"
            >
              <span>Back to Top</span>
              <ArrowUp aria-hidden="true" className="h-3.5 w-3.5" strokeWidth={1.75} />
            </a>
          </div>
        </div>
      </Container>
    </footer>
  );
}
