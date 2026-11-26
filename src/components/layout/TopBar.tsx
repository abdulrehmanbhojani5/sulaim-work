import { Phone } from "lucide-react";
import { clinic } from "@/data/clinic";
import { formatPhoneLink } from "@/lib/utils";

export function TopBar() {
  return (
    <div className="bg-navy text-white">
      <div className="container-page flex flex-wrap items-center justify-center gap-x-6 gap-y-2 py-2.5 text-sm">
        <p className="font-medium tracking-wide">
          Schedule an Appointment — Call Now{" "}
          <a
            href={formatPhoneLink(clinic.contact.phone)}
            className="font-semibold text-teal underline-offset-2 hover:underline"
          >
            {clinic.contact.phoneDisplay}
          </a>
        </p>
        <a
          href={formatPhoneLink(clinic.contact.phone)}
          className="inline-flex items-center gap-1.5 text-white/85 transition hover:text-white"
        >
          <Phone className="h-3.5 w-3.5" />
          Call Clinic
        </a>
      </div>
    </div>
  );
}
