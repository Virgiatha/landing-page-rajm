import { Clock, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { site } from "@/content/site";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ContactForm } from "@/components/forms/ContactForm";

export function Contact() {
  const { contact, contactInfo } = site;
  const whatsappDigits = contactInfo.whatsapp.replace(/[^\d]/g, "");
  const mapsIsLink = /^https?:\/\//.test(contactInfo.mapsUrl);

  return (
    <section id="contact" aria-labelledby="contact-heading" tabIndex={-1} className="scroll-mt-20 bg-mist-50 py-20 md:py-28">
      <Container className="reveal">
        <SectionHeading
          id="contact-heading"
          eyebrow={contact.eyebrow}
          title={contact.heading}
          description={contact.intro}
        />

        <div className="mt-14 grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
          <div className="rounded-card border border-mist-200 bg-white p-7 shadow-soft sm:p-8">
            <h3 className="font-display text-xl font-bold text-ink-900">{site.company.shortName}</h3>
            <p className="mt-1 text-sm text-ink-500">{site.company.tagline}</p>

            <ul className="mt-6 space-y-4 text-sm">
              <li className="flex gap-3">
                <MapPin aria-hidden="true" className="mt-0.5 h-5 w-5 shrink-0 text-brand-600" />
                <div>
                  <p className="font-medium text-ink-800">Alamat</p>
                  <p className="mt-0.5 leading-relaxed text-ink-500">{contactInfo.address}</p>
                  {mapsIsLink ? (
                    <a
                      href={contactInfo.mapsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-1 inline-block font-medium text-brand-700 underline-offset-4 hover:underline"
                    >
                      Buka di Google Maps
                    </a>
                  ) : null}
                </div>
              </li>
              <li className="flex gap-3">
                <Phone aria-hidden="true" className="mt-0.5 h-5 w-5 shrink-0 text-brand-600" />
                <div>
                  <p className="font-medium text-ink-800">Telepon</p>
                  <p className="mt-0.5 text-ink-500">{contactInfo.phone}</p>
                </div>
              </li>
              <li className="flex gap-3">
                <MessageCircle aria-hidden="true" className="mt-0.5 h-5 w-5 shrink-0 text-brand-600" />
                <div>
                  <p className="font-medium text-ink-800">WhatsApp</p>
                  {whatsappDigits ? (
                    <a
                      href={`https://wa.me/${whatsappDigits}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-0.5 inline-block text-ink-500 underline-offset-4 hover:text-brand-700 hover:underline"
                    >
                      {contactInfo.whatsapp}
                    </a>
                  ) : (
                    <p className="mt-0.5 text-ink-500">{contactInfo.whatsapp}</p>
                  )}
                </div>
              </li>
              <li className="flex gap-3">
                <Mail aria-hidden="true" className="mt-0.5 h-5 w-5 shrink-0 text-brand-600" />
                <div>
                  <p className="font-medium text-ink-800">Email</p>
                  <p className="mt-0.5 text-ink-500">{contactInfo.email}</p>
                </div>
              </li>
              <li className="flex gap-3">
                <Clock aria-hidden="true" className="mt-0.5 h-5 w-5 shrink-0 text-brand-600" />
                <div>
                  <p className="font-medium text-ink-800">Jam Kerja</p>
                  <p className="mt-0.5 text-ink-500">{contactInfo.officeHours}</p>
                </div>
              </li>
            </ul>

            <div className="mt-7 border-t border-mist-200 pt-5">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-ink-500">Media Sosial</p>
              <ul className="mt-3 flex flex-wrap gap-2">
                {contactInfo.socials.map((social) => (
                  <li key={social.label}>
                    <a
                      href={social.href}
                      className="inline-flex min-h-11 items-center rounded-lg border border-mist-200 px-4 text-sm font-medium text-ink-700 transition-colors hover:border-brand-300 hover:text-brand-700"
                    >
                      {social.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="rounded-card border border-mist-200 bg-white p-7 shadow-soft sm:p-8">
            <ContactForm />
          </div>
        </div>
      </Container>
    </section>
  );
}
