import type { Metadata } from "next";
import { Mail, MapPin, Phone } from "lucide-react";
import { ContactForm } from "@/components/contact/ContactForm";
import { LocationSection } from "@/components/home/LocationSection";
import { PageHero } from "@/components/shared/PageHero";
import { FacebookIcon } from "@/components/shared/SocialIcons";
import { clinic } from "@/data/clinic";
import { formatPhoneLink, formatWhatsAppLink } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Contact",
  description: `Contact ${clinic.name} in DHA Phase 1, Karachi. Phone ${clinic.contact.phoneDisplay}.`,
};

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="Contact Smile Dental Clinic"
        description="Reach us by phone, WhatsApp, email, or the form below."
      />

      <section className="section-pad bg-white">
        <div className="container-page grid gap-10 lg:grid-cols-2">
          <div className="space-y-6">
            <div className="rounded-[1.5rem] border border-border bg-off-white p-6">
              <h2 className="text-xl font-bold text-navy">Clinic details</h2>
              <ul className="mt-5 space-y-4 text-muted">
                <li className="flex gap-3">
                  <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-teal" />
                  <span>{clinic.address.full}</span>
                </li>
                <li>
                  <a
                    href={formatPhoneLink(clinic.contact.phone)}
                    className="inline-flex items-center gap-3 hover:text-navy"
                  >
                    <Phone className="h-5 w-5 text-teal" />
                    {clinic.contact.phoneDisplay}
                  </a>
                </li>
                <li>
                  <a
                    href={formatWhatsAppLink(clinic.contact.whatsapp)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-3 hover:text-navy"
                  >
                    <Phone className="h-5 w-5 text-teal" />
                    WhatsApp {clinic.contact.whatsappDisplay}
                  </a>
                </li>
                <li>
                  <a
                    href={`mailto:${clinic.contact.email}`}
                    className="inline-flex items-center gap-3 hover:text-navy"
                  >
                    <Mail className="h-5 w-5 text-teal" />
                    {clinic.contact.email}
                  </a>
                </li>
                <li>
                  <a
                    href={clinic.contact.facebook}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-3 hover:text-navy"
                  >
                    <FacebookIcon className="h-5 w-5 text-teal" />
                    Facebook
                  </a>
                </li>
              </ul>
            </div>

            <div className="rounded-[1.5rem] border border-border bg-off-white p-6">
              <h2 className="text-xl font-bold text-navy">Hours</h2>
              <p className="mt-3 text-muted">{clinic.hours.weekdays}</p>
              <p className="text-muted">{clinic.hours.sunday}</p>
            </div>
          </div>

          <ContactForm />
        </div>
      </section>

      <LocationSection />
    </>
  );
}
