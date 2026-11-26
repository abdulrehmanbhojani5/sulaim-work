export interface NavItem {
  label: string;
  href: string;
  children?: { label: string; href: string }[];
}

export const mainNavigation: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  {
    label: "Services",
    href: "/services",
    children: [
      { label: "All Services", href: "/services" },
      { label: "Teeth Cleaning", href: "/services/teeth-cleaning" },
      { label: "Root Canal", href: "/services/root-canal" },
      { label: "Teeth Whitening", href: "/services/teeth-whitening" },
      { label: "Dental Implants", href: "/services/dental-implants" },
      { label: "Orthodontics", href: "/services/orthodontics" },
    ],
  },
  { label: "Reviews", href: "/reviews" },
  { label: "Contact", href: "/contact" },
  { label: "Book Appointment", href: "/appointment" },
];

export const footerNavigation = {
  services: [
    { label: "General Checkup", href: "/services/dental-consultation" },
    { label: "Teeth Cleaning", href: "/services/teeth-cleaning" },
    { label: "Root Canal", href: "/services/root-canal" },
    { label: "Whitening", href: "/services/teeth-whitening" },
    { label: "Implants", href: "/services/dental-implants" },
    { label: "Orthodontics", href: "/services/orthodontics" },
  ],
  clinic: [
    { label: "About Us", href: "/about" },
    { label: "Our Dentist", href: "/about#dentist" },
    { label: "Patient Reviews", href: "/reviews" },
    { label: "Book Appointment", href: "/appointment" },
    { label: "Contact", href: "/contact" },
  ],
};

export const faqs = [
  {
    question: "How can I book an appointment at Smile Dental Clinic?",
    answer:
      "You can request an appointment through our online form, call us, or message us on WhatsApp. Our team will confirm your preferred date and time.",
  },
  {
    question: "Where is Smile Dental Clinic located?",
    answer:
      "Smile Dental Clinic is in Defence Garden, DHA, Karachi (S/415, Block 52, DHA Phase 1 per InstaCare). Use Get Directions on our Contact page for the Google Maps pin.",
  },
  {
    question: "Who is the dentist at Smile Dental Clinic?",
    answer:
      "Dr. Aqsa Abdul Ghaffar (BDS, RDS) practices at Smile Dental Clinic. Her InstaCare profile lists 6 years of experience and 98% patient satisfaction.",
  },
  {
    question: "What are the clinic opening hours?",
    answer:
      "According to the Google Maps listing: Monday–Saturday 11:00 AM–11:00 PM, and Sunday 4:00 PM–10:00 PM.",
  },
  {
    question: "What treatments are available?",
    answer:
      "Treatments listed on Dr. Aqsa’s InstaCare profile include checkups, cleaning & scaling, fillings, root canal, whitening, veneers, implants, crowns & bridges, dentures, orthodontics, and gum care. Availability for a specific procedure is confirmed at consultation.",
  },
];
