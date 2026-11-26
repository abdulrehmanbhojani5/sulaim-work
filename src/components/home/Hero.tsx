"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, MapPin, Star } from "lucide-react";
import { clinic } from "@/data/clinic";

export function Hero() {
  return (
    <section className="relative overflow-hidden gradient-hero text-white">
      <div
        className="pointer-events-none absolute inset-0 opacity-30"
        style={{
          backgroundImage:
            "radial-gradient(circle at 20% 20%, rgba(255,255,255,0.18), transparent 35%), radial-gradient(circle at 80% 10%, rgba(221,245,240,0.2), transparent 30%)",
        }}
      />
      <div className="container-page relative grid min-h-[78vh] items-center gap-10 py-16 lg:grid-cols-[1.1fr_0.9fr] lg:py-20">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
        >
          <p className="mb-4 text-sm font-semibold uppercase tracking-[0.22em] text-mint">
            Smile Dental Clinic · DHA Phase 1
          </p>
          <h1 className="heading-display max-w-xl text-4xl text-white sm:text-5xl lg:text-6xl">
            {clinic.tagline}
          </h1>
          <p className="mt-5 max-w-xl text-base leading-relaxed text-white/80 sm:text-lg">
            {clinic.supportingText}
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/appointment" className="btn-primary">
              Book an Appointment
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link href="/services" className="btn-secondary">
              Explore Our Services
            </Link>
          </div>

          <div className="mt-10 flex flex-wrap gap-6 text-sm text-white/80">
            <div className="inline-flex items-center gap-2">
              <Star className="h-4 w-4 fill-teal text-teal" />
              <span>
                {clinic.googleRating.rating.toFixed(1)} Google rating ·{" "}
                {clinic.googleRating.reviewCount} reviews
              </span>
            </div>
            <div className="inline-flex items-center gap-2">
              <MapPin className="h-4 w-4 text-teal" />
              <span>Defence Garden, DHA Karachi</span>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.15, ease: "easeOut" }}
          className="relative"
        >
          <div className="relative overflow-hidden rounded-[2rem] border border-white/15 bg-white/5 p-3 shadow-2xl backdrop-blur-sm">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="https://images.unsplash.com/photo-1606811841689-23dfddce3e95?auto=format&fit=crop&w=1200&q=80"
              alt="Modern dental care chair and clinic environment"
              className="aspect-[4/5] w-full rounded-[1.5rem] object-cover sm:aspect-[5/6]"
            />
            <div className="absolute inset-x-8 bottom-8 rounded-2xl bg-white/95 p-4 text-navy shadow-lg">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-teal-dark">
                Care by
              </p>
              <p className="mt-1 text-lg font-bold">{clinic.dentist.name}</p>
              <p className="text-sm text-muted">
                {clinic.dentist.qualifications.join(", ")} ·{" "}
                {clinic.dentist.experienceYears} years experience
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
