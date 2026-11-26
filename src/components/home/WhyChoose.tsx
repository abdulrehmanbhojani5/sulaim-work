"use client";

import { motion } from "framer-motion";
import { Heart, MapPinned, ShieldCheck, Sparkles } from "lucide-react";
import { SectionHeading } from "@/components/shared/SectionHeading";

const reasons = [
  {
    icon: ShieldCheck,
    title: "Qualified dental care",
    text: "Treatment by Dr. Aqsa Abdul Ghaffar (BDS, RDS) with verified InstaCare credentials.",
  },
  {
    icon: Heart,
    title: "Patient comfort first",
    text: "A calm, personalized approach focused on healthy smiles and lasting confidence.",
  },
  {
    icon: MapPinned,
    title: "Convenient DHA location",
    text: "Located in Defence Garden with evening hours most days of the week.",
  },
  {
    icon: Sparkles,
    title: "Trusted local rating",
    text: "5.0 Google rating from verified reviews on the clinic’s Google Maps listing.",
  },
];

export function WhyChoose() {
  return (
    <section className="section-pad bg-white">
      <div className="container-page">
        <SectionHeading
          eyebrow="Why Choose Us"
          title="Why patients choose Smile Dental Clinic"
          description="Clear information, accessible care, and a focus on comfort — grounded in verified clinic details."
        />
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {reasons.map((reason, index) => (
            <motion.div
              key={reason.title}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.06, duration: 0.4 }}
              className="rounded-[1.5rem] border border-border bg-off-white p-6"
            >
              <span className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-mint text-teal">
                <reason.icon className="h-5 w-5" />
              </span>
              <h3 className="text-lg font-bold text-navy">{reason.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">
                {reason.text}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
