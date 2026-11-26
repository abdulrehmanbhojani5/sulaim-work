import type { Metadata } from "next";
import { AppointmentForm } from "@/components/appointment/AppointmentForm";
import { PageHero } from "@/components/shared/PageHero";
import { clinic } from "@/data/clinic";
import { formatPhoneLink, formatWhatsAppLink } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Book Appointment",
  description: `Request a dental appointment at ${clinic.name}, DHA Phase 1, Karachi.`,
};

export default function AppointmentPage() {
  return (
    <>
      <PageHero
        eyebrow="Appointment"
        title="Book an appointment"
        description="Share your preferred date and service. The clinic will confirm your request."
      />

      <section className="section-pad bg-off-white">
        <div className="container-page grid gap-10 lg:grid-cols-[0.9fr_1.1fr]">
          <div>
            <h2 className="heading-display text-3xl text-navy">
              Prefer to talk to someone?
            </h2>
            <p className="mt-4 text-muted">
              Call or WhatsApp the clinic directly and we will help you schedule
              a visit with {clinic.dentist.name}.
            </p>
            <div className="mt-6 space-y-3">
              <a
                href={formatPhoneLink(clinic.contact.phone)}
                className="btn-primary inline-flex w-full sm:w-auto"
              >
                Call {clinic.contact.phoneDisplay}
              </a>
              <a
                href={formatWhatsAppLink(clinic.contact.whatsapp)}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-outline inline-flex w-full sm:w-auto"
              >
                WhatsApp the Clinic
              </a>
            </div>
            <div className="mt-8 rounded-2xl border border-border bg-white p-5 text-sm text-muted">
              <p className="font-semibold text-navy">Clinic hours</p>
              <p className="mt-2">{clinic.hours.weekdays}</p>
              <p>{clinic.hours.sunday}</p>
            </div>
          </div>

          <AppointmentForm />
        </div>
      </section>
    </>
  );
}
