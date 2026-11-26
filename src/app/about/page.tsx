import type { Metadata } from "next";
import { DentistIntro } from "@/components/home/DentistIntro";
import { WhyChoose } from "@/components/home/WhyChoose";
import { AppointmentCTA } from "@/components/home/AppointmentCTA";
import { PageHero } from "@/components/shared/PageHero";
import { clinic } from "@/data/clinic";

export const metadata: Metadata = {
  title: "About Us",
  description: `Learn about ${clinic.name} and Dr. Aqsa Abdul Ghaffar in DHA Phase 1, Karachi.`,
};

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About"
        title={`About ${clinic.name}`}
        description={clinic.description}
      />

      <section className="section-pad bg-white">
        <div className="container-page grid gap-10 lg:grid-cols-2">
          <div>
            <h2 className="heading-display text-3xl text-navy sm:text-4xl">
              Patient-centered dentistry in DHA
            </h2>
            <p className="mt-4 leading-relaxed text-muted">
              {clinic.description}
            </p>
            <p className="mt-4 leading-relaxed text-muted">
              Our clinic is located at {clinic.address.full}. Opening hours
              follow the Google Maps listing: {clinic.hours.weekdays};{" "}
              {clinic.hours.sunday}.
            </p>
          </div>
          <div className="overflow-hidden rounded-[1.75rem]">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?auto=format&fit=crop&w=1200&q=80"
              alt="Dental instruments prepared for a clinical consultation"
              className="aspect-[4/3] w-full object-cover"
            />
          </div>
        </div>
      </section>

      <DentistIntro />
      <WhyChoose />
      <AppointmentCTA />
    </>
  );
}
