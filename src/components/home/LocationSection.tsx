"use client";

import { motion } from "framer-motion";
import { Clock3, ExternalLink, MapPin, Navigation } from "lucide-react";
import { clinic } from "@/data/clinic";
import { SectionHeading } from "@/components/shared/SectionHeading";

export function LocationSection() {
  return (
    <section className="section-pad bg-white">
      <div className="container-page grid gap-10 lg:grid-cols-2">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <SectionHeading
            align="left"
            eyebrow="Visit Us"
            title="Find Smile Dental Clinic"
            description="Conveniently located in Defence Garden, DHA Karachi."
          />

          <div className="mt-8 space-y-5">
            <div className="flex gap-3">
              <MapPin className="mt-1 h-5 w-5 shrink-0 text-teal" />
              <div>
                <p className="font-semibold text-navy">Address</p>
                <p className="text-muted">{clinic.address.full}</p>
                {clinic.googleListingAddress.pendingVerification ? (
                  <p className="mt-2 text-xs text-muted">
                    Note: Google Maps currently lists{" "}
                    {clinic.googleListingAddress.line1},{" "}
                    {clinic.googleListingAddress.line2}. Confirm preferred
                    public address with the clinic.
                  </p>
                ) : null}
              </div>
            </div>

            <div className="flex gap-3">
              <Clock3 className="mt-1 h-5 w-5 shrink-0 text-teal" />
              <div>
                <p className="font-semibold text-navy">Opening Hours</p>
                <p className="text-muted">{clinic.hours.weekdays}</p>
                <p className="text-muted">{clinic.hours.sunday}</p>
                <p className="mt-1 text-xs text-muted">
                  Source: {clinic.hours.source}
                </p>
              </div>
            </div>

            <a
              href={clinic.location.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary inline-flex"
            >
              <Navigation className="h-4 w-4" />
              Get Directions
              <ExternalLink className="h-4 w-4" />
            </a>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="overflow-hidden rounded-[1.75rem] border border-border bg-mint/40 shadow-sm"
        >
          <iframe
            title="Smile Dental Clinic on Google Maps"
            src={`https://maps.google.com/maps?q=${clinic.location.lat},${clinic.location.lng}&z=16&output=embed`}
            className="h-[22rem] w-full border-0 lg:h-full min-h-[22rem]"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            allowFullScreen
          />
        </motion.div>
      </div>
    </section>
  );
}
