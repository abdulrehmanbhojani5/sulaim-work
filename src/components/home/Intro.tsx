"use client";

import { motion } from "framer-motion";
import { clinic } from "@/data/clinic";
import { SectionHeading } from "@/components/shared/SectionHeading";

export function Intro() {
  return (
    <section className="section-pad gradient-mint pattern-dots">
      <div className="container-page">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5 }}
        >
          <SectionHeading
            eyebrow="Welcome"
            title="Premium dental care in DHA Phase 1, Karachi"
            description={clinic.description}
          />
        </motion.div>
      </div>
    </section>
  );
}
