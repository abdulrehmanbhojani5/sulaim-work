import { clinic } from "@/data/clinic";
import { absoluteUrl } from "@/lib/utils";

export function JsonLd() {
  const data = {
    "@context": "https://schema.org",
    "@type": "Dentist",
    name: clinic.name,
    description: clinic.description,
    url: absoluteUrl("/"),
    telephone: clinic.contact.phone,
    email: clinic.contact.email,
    image: absoluteUrl("/og-image.svg"),
    address: {
      "@type": "PostalAddress",
      streetAddress: clinic.address.line1,
      addressLocality: clinic.address.city,
      addressRegion: "Sindh",
      addressCountry: "PK",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: clinic.location.lat,
      longitude: clinic.location.lng,
    },
    openingHoursSpecification: clinic.hours.schedule.map((item) => ({
      "@type": "OpeningHoursSpecification",
      dayOfWeek: item.day,
      opens: item.open,
      closes: item.close,
    })),
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: clinic.googleRating.rating,
      reviewCount: clinic.googleRating.reviewCount,
      bestRating: 5,
      worstRating: 1,
    },
    sameAs: [clinic.contact.facebook, clinic.location.googleMapsUrl],
    employee: {
      "@type": "Person",
      name: clinic.dentist.name,
      jobTitle: clinic.dentist.title,
      description: clinic.dentist.shortBio,
    },
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}
