import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { Service } from "@/data/services";
import { ServiceIcon } from "@/components/shared/ServiceIcon";

export function ServiceCard({ service }: { service: Service }) {
  return (
    <Link
      href={`/services/${service.slug}`}
      className="group flex h-full flex-col rounded-[1.5rem] border border-border bg-white p-6 transition hover:-translate-y-1 hover:border-teal/40 hover:shadow-xl hover:shadow-teal/10"
    >
      <span className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-mint text-teal transition group-hover:bg-teal group-hover:text-white">
        <ServiceIcon name={service.icon} />
      </span>
      <h3 className="text-xl font-bold text-navy">{service.name}</h3>
      <p className="mt-3 flex-1 text-sm leading-relaxed text-muted">
        {service.summary}
      </p>
      <span className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-teal-dark">
        Learn more
        <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
      </span>
    </Link>
  );
}
