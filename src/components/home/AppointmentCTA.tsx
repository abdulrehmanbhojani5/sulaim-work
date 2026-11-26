"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Phone } from "lucide-react";
import { clinic } from "@/data/clinic";
import { formatPhoneLink } from "@/lib/utils";

export function AppointmentCTA() {
  return (
    <section className="section-pad">
      <div className="container-page">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="overflow-hidden rounded-[2rem] gradient-hero px-8 py-12 text-white sm:px-12"
        >
          <div className="max-w-2xl">
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-mint">
              Book Your Visit
            </p>
            <h2 className="heading-display mt-3 text-3xl text-white sm:text-4xl">
              Ready for a healthier, more confident smile?
            </h2>
            <p className="mt-4 text-white/80">
              Request an appointment online or call the clinic. Our team will
              confirm your preferred date and time.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/appointment" className="btn-primary">
                Book an Appointment
                <ArrowRight className="h-4 w-4" />
              </Link>
              <a
                href={formatPhoneLink(clinic.contact.phone)}
                className="btn-secondary"
              >
                <Phone className="h-4 w-4" />
                {clinic.contact.phoneDisplay}
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
