import type { Metadata } from "next";
import { AppointmentCTA } from "@/components/home/AppointmentCTA";
import { ReviewsSection } from "@/components/reviews/ReviewsSection";
import { PageHero } from "@/components/shared/PageHero";
import { clinic } from "@/data/clinic";

export const metadata: Metadata = {
  title: "Patient Reviews",
  description: `Read verified patient feedback for ${clinic.name}. Google rating ${clinic.googleRating.rating}/5 from ${clinic.googleRating.reviewCount} reviews.`,
};

export default function ReviewsPage() {
  return (
    <>
      <PageHero
        eyebrow="Reviews"
        title="Patient reviews"
        description="Genuine feedback only. Aggregate Google rating is verified; individual quotes are added when available from client-approved sources."
      />
      <ReviewsSection showHeader={false} />
      <AppointmentCTA />
    </>
  );
}
