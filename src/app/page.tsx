import { AboutPreview } from "@/components/home/AboutPreview";
import { AppointmentCTA } from "@/components/home/AppointmentCTA";
import { DentistIntro } from "@/components/home/DentistIntro";
import { FAQ } from "@/components/home/FAQ";
import { Hero } from "@/components/home/Hero";
import { Intro } from "@/components/home/Intro";
import { LocationSection } from "@/components/home/LocationSection";
import { ServicesPreview } from "@/components/home/ServicesPreview";
import { TrustIndicators } from "@/components/home/TrustIndicators";
import { WhyChoose } from "@/components/home/WhyChoose";
import { ReviewsSection } from "@/components/reviews/ReviewsSection";
import { ContactForm } from "@/components/contact/ContactForm";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { clinic } from "@/data/clinic";
import { formatPhoneLink, formatWhatsAppLink } from "@/lib/utils";
import { Mail, Phone } from "lucide-react";
import { FacebookIcon } from "@/components/shared/SocialIcons";

export default function HomePage() {
  return (
    <>
      <Hero />
      <Intro />
      <TrustIndicators />
      <ServicesPreview />
      <AboutPreview />
      <DentistIntro />
      <WhyChoose />
      <ReviewsSection limit={3} />
      <AppointmentCTA />
      <LocationSection />
      <FAQ />

      <section className="section-pad bg-white">
        <div className="container-page grid gap-10 lg:grid-cols-2">
          <div>
            <SectionHeading
              align="left"
              eyebrow="Contact"
              title="Get in touch with the clinic"
              description="Call, WhatsApp, email, or send a message — we’ll help you schedule care."
            />
            <ul className="mt-8 space-y-4 text-muted">
              <li>
                <a
                  href={formatPhoneLink(clinic.contact.phone)}
                  className="inline-flex items-center gap-3 font-medium text-navy hover:text-teal-dark"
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
                  className="inline-flex items-center gap-3 font-medium text-navy hover:text-teal-dark"
                >
                  <Phone className="h-5 w-5 text-teal" />
                  WhatsApp {clinic.contact.whatsappDisplay}
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${clinic.contact.email}`}
                  className="inline-flex items-center gap-3 font-medium text-navy hover:text-teal-dark"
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
                  className="inline-flex items-center gap-3 font-medium text-navy hover:text-teal-dark"
                >
                  <FacebookIcon className="h-5 w-5 text-teal" />
                  Facebook Page
                </a>
              </li>
            </ul>
          </div>
          <ContactForm />
        </div>
      </section>
    </>
  );
}
