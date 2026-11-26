import type { Metadata } from "next";
import { AppointmentCTA } from "@/components/home/AppointmentCTA";
import { PageHero } from "@/components/shared/PageHero";
import { ServiceCard } from "@/components/services/ServiceCard";
import { serviceCategories, services } from "@/data/services";
import { clinic } from "@/data/clinic";

export const metadata: Metadata = {
  title: "Dental Services",
  description: `Explore dental treatments at ${clinic.name} in DHA Phase 1, Karachi.`,
};

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="Services"
        title="Dental treatments at Smile Dental Clinic"
        description="Services listed below are supported by Dr. Aqsa Abdul Ghaffar’s InstaCare profile and related clinic sources. Suitability is confirmed at consultation."
      />

      <section className="section-pad bg-off-white">
        <div className="container-page space-y-14">
          {serviceCategories.map((category) => {
            const items = services.filter((s) => s.category === category.id);
            if (!items.length) return null;
            return (
              <div key={category.id}>
                <div className="mb-6 max-w-2xl">
                  <h2 className="heading-display text-2xl text-navy sm:text-3xl">
                    {category.name}
                  </h2>
                  <p className="mt-2 text-muted">{category.description}</p>
                </div>
                <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                  {items.map((service) => (
                    <ServiceCard key={service.slug} service={service} />
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      <AppointmentCTA />
    </>
  );
}
