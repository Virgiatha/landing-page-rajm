import { Clock, Mail, MapPin, MessageCircle, Phone, Send } from "lucide-react";
import { site } from "@/content/site";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Card } from "@/components/ui/Card";
import { IconTile } from "@/components/ui/IconTile";
import { TextLink } from "@/components/ui/TextLink";
import { SocialLinks } from "@/components/ui/SocialLinks";
import { ContactForm } from "@/components/forms/ContactForm";
import { isHttpUrl, mailtoHref, whatsappHref } from "@/lib/links";

const linkClass =
  "inline-flex min-h-11 items-center text-body font-medium text-primary underline underline-offset-4 transition-colors duration-160 ease-system hover:text-primary-hover active:text-primary-pressed focus-visible:rounded-xs focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary";

export function Contact() {
  const { contact, contactInfo } = site;
  const mapsIsLink = isHttpUrl(contactInfo.mapsUrl);
  const emailUrl = mailtoHref(contactInfo.email);
  const waUrl = whatsappHref(contactInfo.whatsapp);

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      tabIndex={-1}
      className="scroll-mt-20 md:scroll-mt-24"
    >
      <Container>
        <SectionHeading
          id="contact-heading"
          eyebrow={contact.eyebrow}
          icon={<Send className="h-3 w-3" strokeWidth={2.2} />}
          title={contact.heading}
          highlight={contact.headingHighlight}
          description={contact.intro}
        />

        <div className="reveal mt-12 grid gap-6 lg:grid-cols-12">
          <Card as="article" className="lg:col-span-5">
            <div className="flex items-center gap-3">
              <IconTile>
                <Phone aria-hidden="true" className="h-5 w-5" strokeWidth={1.5} />
              </IconTile>
              <h3 className="font-display text-title font-medium text-on-surface">
                {site.footer.contactHeading}
              </h3>
            </div>
            <p className="mt-3 text-pretty text-body text-on-surface-variant">
              {site.company.name}. {site.company.tagline}.
            </p>

            <ul className="mt-6 space-y-5">
              <li className="flex gap-3">
                <MapPin
                  aria-hidden="true"
                  className="mt-0.5 h-5 w-5 shrink-0 text-primary"
                  strokeWidth={1.5}
                />
                <div>
                  <p className="text-label font-medium text-on-surface">Alamat</p>
                  <p className="mt-1 text-pretty text-body text-on-surface-variant">
                    {contactInfo.address}
                  </p>
                  {mapsIsLink ? (
                    <TextLink href={contactInfo.mapsUrl} className="mt-1">
                      Buka di Google Maps
                    </TextLink>
                  ) : null}
                </div>
              </li>
              <li className="flex gap-3">
                <MessageCircle
                  aria-hidden="true"
                  className="mt-0.5 h-5 w-5 shrink-0 text-primary"
                  strokeWidth={1.5}
                />
                <div>
                  <p className="text-label font-medium text-on-surface">WhatsApp</p>
                  {waUrl ? (
                    <a
                      href={waUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={linkClass}
                    >
                      {contactInfo.whatsapp}
                    </a>
                  ) : (
                    <p className="mt-1 text-body text-on-surface-variant">{contactInfo.whatsapp}</p>
                  )}
                </div>
              </li>

              <li className="flex gap-3">
                <Mail
                  aria-hidden="true"
                  className="mt-0.5 h-5 w-5 shrink-0 text-primary"
                  strokeWidth={1.5}
                />
                <div>
                  <p className="text-label font-medium text-on-surface">Email</p>
                  {emailUrl ? (
                    <a href={emailUrl} className={linkClass}>
                      {contactInfo.email}
                    </a>
                  ) : (
                    <p className="mt-1 break-words text-body text-on-surface-variant">
                      {contactInfo.email}
                    </p>
                  )}
                </div>
              </li>

              <li className="flex gap-3">
                <Clock
                  aria-hidden="true"
                  className="mt-0.5 h-5 w-5 shrink-0 text-primary"
                  strokeWidth={1.5}
                />
                <div>
                  <p className="text-label font-medium text-on-surface">Jam Kerja</p>
                  <p className="mt-1 text-body text-on-surface-variant">{contactInfo.officeHours}</p>
                </div>
              </li>
            </ul>

            <div className="mt-6 border-t border-hairline pt-5">
              <p className="text-label font-medium text-on-surface">Media Sosial</p>
              <SocialLinks socials={contactInfo.socials} className="mt-2" />
            </div>
          </Card>

          <Card as="article" className="lg:col-span-7">
            <ContactForm />
          </Card>
        </div>
      </Container>
    </section>
  );
}
