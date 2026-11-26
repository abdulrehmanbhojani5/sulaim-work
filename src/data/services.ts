/**
 * Dental services for Smile Dental Clinic.
 * Only treatments supported by client sources (primarily Dr. Aqsa's InstaCare
 * field of interest / services list, plus Google listing mentions) are included.
 */

export type ServiceCategory = "general" | "cosmetic" | "restorative" | "orthodontics";

export interface Service {
  slug: string;
  name: string;
  shortName: string;
  category: ServiceCategory;
  summary: string;
  description: string;
  icon: "sparkles" | "shield" | "smile" | "tooth" | "heart" | "scan" | "wrench" | "star";
  featured: boolean;
  source: string;
}

export const serviceCategories: {
  id: ServiceCategory;
  name: string;
  description: string;
}[] = [
  {
    id: "general",
    name: "General Dentistry",
    description: "Everyday care for healthy teeth and gums.",
  },
  {
    id: "cosmetic",
    name: "Cosmetic Dentistry",
    description: "Treatments focused on a brighter, more confident smile.",
  },
  {
    id: "restorative",
    name: "Restorative Care",
    description: "Repair and replace damaged or missing teeth.",
  },
  {
    id: "orthodontics",
    name: "Orthodontics",
    description: "Alignment options for a straighter smile.",
  },
];

export const services: Service[] = [
  {
    slug: "dental-consultation",
    name: "Dental Consultation & Checkup",
    shortName: "Checkups",
    category: "general",
    summary: "Comprehensive oral examination and treatment planning.",
    description:
      "A thorough dental checkup to assess oral health, discuss concerns, and plan personalized care. Listed among Dr. Aqsa Abdul Ghaffar’s practice services on InstaCare.",
    icon: "scan",
    featured: true,
    source: "InstaCare doctor profile",
  },
  {
    slug: "teeth-cleaning",
    name: "Teeth Cleaning & Scaling",
    shortName: "Cleaning",
    category: "general",
    summary: "Professional cleaning and scaling for healthier gums.",
    description:
      "Professional teeth cleaning and scaling to remove plaque and tartar. Confirmed among Dr. Aqsa’s listed services on InstaCare and mentioned in the clinic’s Google listing overview.",
    icon: "sparkles",
    featured: true,
    source: "InstaCare; Google Maps overview",
  },
  {
    slug: "fillings",
    name: "Dental Fillings",
    shortName: "Fillings",
    category: "general",
    summary: "Restore teeth damaged by decay with quality fillings.",
    description:
      "Dental fillings to treat cavities and restore tooth structure. Listed in Dr. Aqsa Abdul Ghaffar’s InstaCare field of interest / services.",
    icon: "shield",
    featured: false,
    source: "InstaCare doctor profile",
  },
  {
    slug: "root-canal",
    name: "Root Canal Treatment",
    shortName: "Root Canal",
    category: "restorative",
    summary: "Careful root canal therapy to relieve pain and save teeth.",
    description:
      "Root canal treatment (including rotary RCT) aimed at relieving infection and preserving the natural tooth. Listed on Dr. Aqsa’s InstaCare profile.",
    icon: "heart",
    featured: true,
    source: "InstaCare doctor profile",
  },
  {
    slug: "teeth-whitening",
    name: "Teeth Whitening",
    shortName: "Whitening",
    category: "cosmetic",
    summary: "Professional whitening for a brighter smile.",
    description:
      "Professional teeth whitening and bleaching options. Listed among Dr. Aqsa Abdul Ghaffar’s services on InstaCare.",
    icon: "star",
    featured: true,
    source: "InstaCare doctor profile",
  },
  {
    slug: "veneers",
    name: "Veneers & Smile Design",
    shortName: "Veneers",
    category: "cosmetic",
    summary: "Veneers and smile design for a refined appearance.",
    description:
      "Dental veneers and smile design to improve the look of front teeth. Explicitly listed on Dr. Aqsa’s InstaCare profile.",
    icon: "smile",
    featured: false,
    source: "InstaCare doctor profile",
  },
  {
    slug: "dental-implants",
    name: "Dental Implants",
    shortName: "Implants",
    category: "restorative",
    summary: "Implant solutions for missing teeth.",
    description:
      "Dental implants to restore missing teeth. Listed on Dr. Aqsa’s InstaCare profile and mentioned in the clinic’s Google listing overview.",
    icon: "tooth",
    featured: true,
    source: "InstaCare; Google Maps overview",
  },
  {
    slug: "crowns-bridges",
    name: "Crowns & Bridges",
    shortName: "Crowns",
    category: "restorative",
    summary: "Aesthetic crowns and bridges for restored function.",
    description:
      "Aesthetic crowns and bridges to restore damaged or missing teeth. Listed on Dr. Aqsa’s InstaCare profile.",
    icon: "wrench",
    featured: false,
    source: "InstaCare doctor profile",
  },
  {
    slug: "dentures",
    name: "Dentures & Artificial Teeth",
    shortName: "Dentures",
    category: "restorative",
    summary: "Comfortable dentures and artificial teeth options.",
    description:
      "Dentures and artificial teeth to restore chewing function and appearance. Listed on Dr. Aqsa’s InstaCare profile.",
    icon: "tooth",
    featured: false,
    source: "InstaCare doctor profile",
  },
  {
    slug: "orthodontics",
    name: "Orthodontic Treatment",
    shortName: "Braces",
    category: "orthodontics",
    summary: "Braces and aligner options for straighter teeth.",
    description:
      "Orthodontic care including metal braces, ceramic braces, and invisible braces options as listed on Dr. Aqsa’s InstaCare profile. Specific appliance availability should be confirmed at consultation.",
    icon: "smile",
    featured: true,
    source: "InstaCare doctor profile",
  },
  {
    slug: "gum-treatment",
    name: "Gums Treatment",
    shortName: "Gums",
    category: "general",
    summary: "Care for gum health and periodontal concerns.",
    description:
      "Gum treatment for healthier supporting tissues. Listed among Dr. Aqsa’s InstaCare services.",
    icon: "heart",
    featured: false,
    source: "InstaCare doctor profile",
  },
  {
    slug: "extraction",
    name: "Tooth Extraction & Disimpaction",
    shortName: "Extraction",
    category: "general",
    summary: "Careful extractions including disimpaction when needed.",
    description:
      "Tooth extraction and disimpaction services as listed on Dr. Aqsa’s InstaCare profile. Suitability is assessed during clinical examination.",
    icon: "wrench",
    featured: false,
    source: "InstaCare doctor profile",
  },
];

export function getServiceBySlug(slug: string): Service | undefined {
  return services.find((s) => s.slug === slug);
}

export function getFeaturedServices(): Service[] {
  return services.filter((s) => s.featured);
}

export function getServicesByCategory(category: ServiceCategory): Service[] {
  return services.filter((s) => s.category === category);
}
