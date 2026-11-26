"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { CheckCircle2 } from "lucide-react";
import { clinic } from "@/data/clinic";
import { SectionHeading } from "@/components/shared/SectionHeading";

const points = [
  "Patient-focused dental care in Defence Garden, DHA",
  "Care led by Dr. Aqsa Abdul Ghaffar (BDS, RDS)",
  "Convenient location with evening hours most days",
  "Appointment requests online, by phone, or WhatsApp",
];

export function AboutPreview() {
  return (
    <section className="section-pad bg-white">
      <div className="container-page grid items-center gap-12 lg:grid-cols-2">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="relative overflow-hidden rounded-[2rem]"
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="https://images.unsplash.com/photo-1629909615184-74f495363b67?auto=format&fit=crop&w=1200&q=80"
            alt="Bright, modern dental clinic interior"
            className="aspect-[4/3] w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-navy/50 to-transparent" />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <SectionHeading
            align="left"
            eyebrow="About the Clinic"
            title="A calm place for healthier, more confident smiles"
            description={clinic.description}
          />
          <ul className="mt-6 space-y-3">
            {points.map((point) => (
              <li key={point} className="flex items-start gap-3 text-text">
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-teal" />
                <span>{point}</span>
              </li>
            ))}
          </ul>
          <Link href="/about" className="btn-primary mt-8 inline-flex">
            Learn More About Us
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
