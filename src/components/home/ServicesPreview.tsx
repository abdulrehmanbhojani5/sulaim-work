"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { getFeaturedServices } from "@/data/services";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { ServiceCard } from "@/components/services/ServiceCard";

export function ServicesPreview() {
  const featured = getFeaturedServices();

  return (
    <section className="section-pad bg-off-white">
      <div className="container-page">
        <SectionHeading
          eyebrow="Treatments"
          title="Comprehensive care, one convenient location"
          description="Treatments listed from Dr. Aqsa Abdul Ghaffar’s InstaCare profile and clinic sources. Confirm suitability during your consultation."
        />

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {featured.map((service, index) => (
            <motion.div
              key={service.slug}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ delay: index * 0.05, duration: 0.4 }}
            >
              <ServiceCard service={service} />
            </motion.div>
          ))}
        </div>

        <div className="mt-10 text-center">
          <Link href="/services" className="btn-outline">
            View All Services
          </Link>
        </div>
      </div>
    </section>
  );
}
