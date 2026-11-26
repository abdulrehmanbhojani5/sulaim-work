"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { clinic } from "@/data/clinic";
import { SectionHeading } from "@/components/shared/SectionHeading";

export function DentistIntro() {
  const { dentist } = clinic;

  return (
    <section id="dentist" className="section-pad gradient-mint">
      <div className="container-page grid items-center gap-12 lg:grid-cols-[0.9fr_1.1fr]">
        <motion.div
          initial={{ opacity: 0, scale: 0.97 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="relative mx-auto w-full max-w-md"
        >
          <div className="overflow-hidden rounded-[2rem] border border-border bg-white p-3 shadow-xl shadow-navy/5">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={dentist.photoUrl}
              alt={`Portrait of ${dentist.name}`}
              className="aspect-[4/5] w-full rounded-[1.4rem] object-cover bg-mint"
              onError={(e) => {
                e.currentTarget.onerror = null;
                e.currentTarget.src =
                  "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&w=900&q=80";
                e.currentTarget.alt =
                  "Professional dental care setting — dentist portrait pending verification";
              }}
            />
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <SectionHeading
            align="left"
            eyebrow="Meet Our Dentist"
            title={dentist.name}
            description={dentist.shortBio}
          />

          <dl className="mt-8 grid gap-4 sm:grid-cols-2">
            <div className="rounded-2xl bg-white p-4 border border-border">
              <dt className="text-xs font-semibold uppercase tracking-[0.14em] text-muted">
                Qualifications
              </dt>
              <dd className="mt-1 text-lg font-bold text-navy">
                {dentist.qualifications.join(", ")}
              </dd>
            </div>
            <div className="rounded-2xl bg-white p-4 border border-border">
              <dt className="text-xs font-semibold uppercase tracking-[0.14em] text-muted">
                Experience
              </dt>
              <dd className="mt-1 text-lg font-bold text-navy">
                {dentist.experienceYears} years
              </dd>
            </div>
            <div className="rounded-2xl bg-white p-4 border border-border">
              <dt className="text-xs font-semibold uppercase tracking-[0.14em] text-muted">
                Satisfaction
              </dt>
              <dd className="mt-1 text-lg font-bold text-navy">
                {dentist.patientSatisfaction}%
              </dd>
            </div>
            <div className="rounded-2xl bg-white p-4 border border-border">
              <dt className="text-xs font-semibold uppercase tracking-[0.14em] text-muted">
                Wait Time
              </dt>
              <dd className="mt-1 text-lg font-bold text-navy">
                {dentist.waitTime}
              </dd>
            </div>
          </dl>

          <p className="mt-4 text-xs text-muted">
            Source: {dentist.source}. Experience and satisfaction figures are as
            listed on the InstaCare profile.
          </p>

          <Link href="/appointment" className="btn-primary mt-8 inline-flex">
            Book with {dentist.name.split(" ").slice(0, 2).join(" ")}
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
