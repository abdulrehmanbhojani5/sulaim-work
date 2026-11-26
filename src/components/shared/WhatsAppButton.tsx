"use client";

import { MessageCircle } from "lucide-react";
import { clinic } from "@/data/clinic";
import { formatWhatsAppLink } from "@/lib/utils";

export function WhatsAppButton() {
  if (!clinic.contact.whatsapp) return null;

  return (
    <a
      href={formatWhatsAppLink(clinic.contact.whatsapp)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp"
      className="fixed bottom-5 right-5 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg shadow-teal/20 transition hover:scale-105 hover:bg-[#1ebe57] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal"
    >
      <MessageCircle className="h-7 w-7" fill="currentColor" />
    </a>
  );
}
