/**
 * Centralized clinic configuration for Smile Dental Clinic.
 * Sources: InstaCare profile, Google Maps listing, Facebook page.
 * Fields marked pendingVerification must be confirmed by the client before treating as final.
 */

export const clinic = {
  name: "Smile Dental Clinic",
  legalName: "Smile Dental Clinic",
  tagline: "Your Smile Deserves Exceptional Care",
  supportingText:
    "Personalized dental care focused on healthy smiles, patient comfort, and confidence.",
  description:
    "Smile Dental Clinic provides patient-centered dental care in Defence Garden, DHA, Karachi. Led by Dr. Aqsa Abdul Ghaffar (BDS, RDS), the clinic focuses on comfortable, personalized treatment for healthier, more confident smiles.",

  /** Primary display address — verified via InstaCare clinic profile and client brief. */
  address: {
    line1: "S/415, Block 52, Defence Garden",
    line2: "DHA Phase 1, Karachi, Pakistan",
    city: "Karachi",
    area: "DHA Phase 1",
    country: "Pakistan",
    full: "S/415, Block 52, Defence Garden, DHA Phase 1, Karachi, Pakistan",
  },

  /**
   * Google Maps listing address (same coordinates / place).
   * Differs from InstaCare shop number — client should confirm which to publish.
   */
  googleListingAddress: {
    line1: "Shop Number 510, Block 37, Defence Garden",
    line2: "DHA Phase 2, Karachi Cantonment, 75500, Pakistan",
    pendingVerification: true,
    note: "Google Maps lists this shop address at the same map pin. Confirm with client which address to display publicly.",
  },

  location: {
    lat: 24.8453262,
    lng: 67.05411,
    googleMapsUrl:
      "https://www.google.com/maps/place/Smile+Dental+Clinic/@24.8453262,67.05411,17z/data=!3m1!4b1!4m6!3m5!1s0x3eb33d3c2f982091:0x40d2076b599da678!8m2!3d24.8453262!4d67.05411!16s%2Fg%2F11w9d5hs21",
    googleMapsEmbedUrl:
      "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3620.0!2d67.05411!3d24.8453262!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3eb33d3c2f982091%3A0x40d2076b599da678!2sSmile%20Dental%20Clinic!5e0!3m2!1sen!2s!4v1700000000000!5m2!1sen!2s",
    placeId: "0x3eb33d3c2f982091:0x40d2076b599da678",
  },

  /** Verified from Google Maps business listing. */
  contact: {
    phone: "+923013823223",
    phoneDisplay: "+92 301 3823223",
    whatsapp: "+923013823223",
    whatsappDisplay: "+92 301 3823223",
    email: "s.dentalclinic10@gmail.com",
    facebook:
      "https://www.facebook.com/profile.php?id=100083004717412",
  },

  /** Verified from Google Maps listing hours. */
  hours: {
    weekdays: "Monday – Saturday: 11:00 AM – 11:00 PM",
    sunday: "Sunday: 4:00 PM – 10:00 PM",
    schedule: [
      { day: "Monday", open: "11:00", close: "23:00" },
      { day: "Tuesday", open: "11:00", close: "23:00" },
      { day: "Wednesday", open: "11:00", close: "23:00" },
      { day: "Thursday", open: "11:00", close: "23:00" },
      { day: "Friday", open: "11:00", close: "23:00" },
      { day: "Saturday", open: "11:00", close: "23:00" },
      { day: "Sunday", open: "16:00", close: "22:00" },
    ],
    source: "Google Maps listing",
  },

  /** Aggregate rating from Google Maps — individual reviews not reliably retrievable without API. */
  googleRating: {
    rating: 5.0,
    reviewCount: 4,
    source: "Google Maps",
  },

  /** Verified from InstaCare clinic / doctor profile. */
  trust: {
    patientSatisfaction: 98,
    experienceYears: 6,
    waitTime: "Under 15 mins",
    source: "InstaCare",
  },

  dentist: {
    name: "Dr. Aqsa Abdul Ghaffar",
    title: "Dentist",
    qualifications: ["BDS", "RDS"],
    experienceYears: 6,
    patientSatisfaction: 98,
    waitTime: "Under 15 mins",
    practices: ["Smile Dental Clinic", "Fatima Bai Hospital"],
    /**
     * Photo hosted on InstaCare CDN. If unavailable at runtime, UI falls back
     * to a professional dental image without claiming it depicts Dr. Aqsa.
     */
    photoUrl:
      "https://ipro.blob.core.windows.net/mydocuments/_dr-aqsa-abdul-ghaffar-3.jpg",
    photoClaim: "authentic" as const,
    shortBio:
      "Dr. Aqsa Abdul Ghaffar is a dentist (BDS, RDS) practicing at Smile Dental Clinic in DHA Phase 1, Karachi. According to her InstaCare profile, she has 6 years of experience and a 98% patient satisfaction rating, with a typical wait time under 15 minutes.",
    source: "InstaCare",
  },

  seo: {
    title: "Smile Dental Clinic | Dentist in DHA Phase 1, Karachi",
    description:
      "Smile Dental Clinic in Defence Garden, DHA Phase 1, Karachi. Care by Dr. Aqsa Abdul Ghaffar (BDS, RDS). Book your dental appointment today.",
    keywords: [
      "Dental Clinic DHA Karachi",
      "Dentist DHA Phase 1 Karachi",
      "Smile Dental Clinic Karachi",
      "Dental Care DHA Karachi",
      "Dr Aqsa Abdul Ghaffar",
      "Dentist Defence Garden Karachi",
    ],
  },

  verificationNotes: [
    "Google Maps lists Shop 510, Block 37, DHA Phase 2; InstaCare lists S/415, Block 52, DHA Phase 1 at the same map coordinates. Confirm preferred public address with the client.",
    "Individual Google review texts were not reliably accessible without a paid API; reviews section links to Google Maps and is configurable via src/data/reviews.ts.",
    "Facebook page content (photos, posts) requires authenticated access; phone, email, and Facebook URL were verified via the Google Maps listing website field.",
    "InstaCare doctor detail page inconsistently mentions 1.5 years in body copy while the profile badge shows 6 years — published value uses the 6-year InstaCare badge as specified.",
  ],
} as const;

export type Clinic = typeof clinic;
