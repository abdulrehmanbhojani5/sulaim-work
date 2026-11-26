import Link from "next/link";
import { Mail, MapPin, Phone, Smile } from "lucide-react";
import { clinic } from "@/data/clinic";
import { footerNavigation } from "@/data/navigation";
import { formatPhoneLink } from "@/lib/utils";
import { FacebookIcon } from "@/components/shared/SocialIcons";

export function Footer() {
  return (
    <footer className="bg-navy-deep text-white">
      <div className="container-page section-pad grid gap-10 md:grid-cols-2 lg:grid-cols-4">
        <div>
          <div className="mb-4 flex items-center gap-3">
            <span className="flex h-11 w-11 items-center justify-center rounded-full bg-teal/20 text-teal">
              <Smile className="h-6 w-6" />
            </span>
            <div>
              <p className="font-bold tracking-wide">{clinic.name}</p>
              <p className="text-sm text-white/60">DHA Phase 1, Karachi</p>
            </div>
          </div>
          <p className="text-sm leading-relaxed text-white/70">
            {clinic.description}
          </p>
        </div>

        <div>
          <h3 className="mb-4 text-sm font-semibold uppercase tracking-[0.16em] text-teal">
            Our Services
          </h3>
          <ul className="space-y-2.5">
            {footerNavigation.services.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="text-sm text-white/75 transition hover:text-white"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="mb-4 text-sm font-semibold uppercase tracking-[0.16em] text-teal">
            Clinic
          </h3>
          <ul className="space-y-2.5">
            {footerNavigation.clinic.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="text-sm text-white/75 transition hover:text-white"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="mb-4 text-sm font-semibold uppercase tracking-[0.16em] text-teal">
            Contact Us
          </h3>
          <ul className="space-y-3 text-sm text-white/75">
            <li className="flex gap-3">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-teal" />
              <span>{clinic.address.full}</span>
            </li>
            <li>
              <a
                href={formatPhoneLink(clinic.contact.phone)}
                className="inline-flex items-center gap-3 transition hover:text-white"
              >
                <Phone className="h-4 w-4 text-teal" />
                {clinic.contact.phoneDisplay}
              </a>
            </li>
            <li>
              <a
                href={`mailto:${clinic.contact.email}`}
                className="inline-flex items-center gap-3 transition hover:text-white"
              >
                <Mail className="h-4 w-4 text-teal" />
                {clinic.contact.email}
              </a>
            </li>
            <li>
              <a
                href={clinic.contact.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-3 transition hover:text-white"
              >
                <FacebookIcon className="h-4 w-4 text-teal" />
                Facebook
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="container-page flex flex-col gap-2 py-5 text-center text-xs text-white/50 sm:flex-row sm:justify-between sm:text-left">
          <p>
            © {new Date().getFullYear()} {clinic.name}. All rights reserved.
          </p>
          <p>Dental Clinic · DHA Phase 1 · Karachi, Pakistan</p>
        </div>
      </div>
    </footer>
  );
}
