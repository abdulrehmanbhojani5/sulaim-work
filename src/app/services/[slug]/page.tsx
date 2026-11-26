import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { AppointmentCTA } from "@/components/home/AppointmentCTA";
import { PageHero } from "@/components/shared/PageHero";
import { ServiceIcon } from "@/components/shared/ServiceIcon";
import { ServiceCard } from "@/components/services/ServiceCard";
import { getServiceBySlug, services } from "@/data/services";
import { clinic } from "@/data/clinic";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return services.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) return { title: "Service" };
  return {
    title: service.name,
    description: `${service.summary} Available at ${clinic.name}, DHA Phase 1, Karachi.`,
  };
}

export default async function ServiceDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) notFound();

  const related = services
    .filter((s) => s.category === service.category && s.slug !== service.slug)
    .slice(0, 3);

  return (
    <>
      <PageHero
        eyebrow="Service"
        title={service.name}
        description={service.summary}
      />

      <section className="section-pad bg-white">
        <div className="container-page grid gap-10 lg:grid-cols-[1.2fr_0.8fr]">
          <div>
            <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-mint text-teal">
              <ServiceIcon name={service.icon} className="h-7 w-7" />
            </div>
            <h2 className="heading-display text-3xl text-navy">About this treatment</h2>
            <p className="mt-4 leading-relaxed text-muted">
              {service.description}
            </p>
            <p className="mt-4 text-sm text-muted">Source: {service.source}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/appointment" className="btn-primary">
                Book an Appointment
              </Link>
              <Link href="/services" className="btn-outline">
                All Services
              </Link>
            </div>
          </div>

          <aside className="rounded-[1.75rem] border border-border bg-off-white p-6">
            <h3 className="text-lg font-bold text-navy">Need this treatment?</h3>
            <p className="mt-2 text-sm text-muted">
              Request an appointment and our team will confirm availability and
              timing with you.
            </p>
            <dl className="mt-6 space-y-3 text-sm">
              <div>
                <dt className="font-semibold text-navy">Clinic</dt>
                <dd className="text-muted">{clinic.name}</dd>
              </div>
              <div>
                <dt className="font-semibold text-navy">Dentist</dt>
                <dd className="text-muted">{clinic.dentist.name}</dd>
              </div>
              <div>
                <dt className="font-semibold text-navy">Location</dt>
                <dd className="text-muted">{clinic.address.full}</dd>
              </div>
            </dl>
          </aside>
        </div>
      </section>

      {related.length ? (
        <section className="section-pad bg-off-white">
          <div className="container-page">
            <h2 className="heading-display mb-8 text-3xl text-navy">Related services</h2>
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((item) => (
                <ServiceCard key={item.slug} service={item} />
              ))}
            </div>
          </div>
        </section>
      ) : null}

      <AppointmentCTA />
    </>
  );
}
