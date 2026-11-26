"use client";

import { motion } from "framer-motion";
import { Clock3, HeartHandshake, Star, Stethoscope } from "lucide-react";
import { clinic } from "@/data/clinic";

const items = [
  {
    icon: Star,
    value: `${clinic.googleRating.rating.toFixed(1)}/5`,
    label: `Google rating (${clinic.googleRating.reviewCount} reviews)`,
  },
  {
    icon: HeartHandshake,
    value: `${clinic.trust.patientSatisfaction}%`,
    label: "Patient satisfaction (InstaCare)",
  },
  {
    icon: Stethoscope,
    value: `${clinic.trust.experienceYears}+ years`,
    label: "Dentist experience (InstaCare)",
  },
  {
    icon: Clock3,
    value: clinic.trust.waitTime,
    label: "Typical wait time (InstaCare)",
  },
];

export function TrustIndicators() {
  return (
    <section className="border-y border-border bg-white">
      <div className="container-page grid gap-6 py-10 sm:grid-cols-2 lg:grid-cols-4">
        {items.map((item, index) => (
          <motion.div
            key={item.label}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.08, duration: 0.4 }}
            className="flex items-start gap-4"
          >
            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-mint text-teal">
              <item.icon className="h-5 w-5" />
            </span>
            <div>
              <p className="text-2xl font-bold text-navy">{item.value}</p>
              <p className="mt-1 text-sm text-muted">{item.label}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
