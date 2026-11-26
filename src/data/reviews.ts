/**
 * Patient reviews for Smile Dental Clinic.
 *
 * RULES:
 * - Do NOT invent fictional reviews.
 * - Individual Google review texts were not reliably accessible without a paid API.
 * - Aggregate rating (5.0 from 4 reviews) is from the Google Maps listing.
 * - Add genuine reviews here when the client provides them or when retrieved with approval.
 */

export type ReviewSource = "google" | "instacare" | "client";

export interface Review {
  id: string;
  author: string;
  rating: number;
  text: string;
  date: string;
  source: ReviewSource;
  sourceLabel: string;
  /** When true, UI must label this as temporary demo content — never use for client presentation. */
  isDemo?: boolean;
}

/**
 * Genuine individual reviews — currently empty because review bodies
 * could not be retrieved reliably from Google Maps / InstaCare without paid APIs.
 * Populate with verbatim patient reviews when available.
 */
export const reviews: Review[] = [];

export const reviewsMeta = {
  googleRating: 5.0,
  googleReviewCount: 4,
  googleMapsUrl:
    "https://www.google.com/maps/place/Smile+Dental+Clinic/@24.8453262,67.05411,17z/data=!3m1!4b1!4m6!3m5!1s0x3eb33d3c2f982091:0x40d2076b599da678!8m2!3d24.8453262!4d67.05411!16s%2Fg%2F11w9d5hs21",
  instacareReviewsAvailable: false,
  note: "Individual review texts pending. Aggregate Google rating is verified. Link patients to Google Maps for full reviews.",
} as const;

export function getPublishedReviews(): Review[] {
  return reviews.filter((r) => !r.isDemo);
}

export function hasPublishedReviews(): boolean {
  return getPublishedReviews().length > 0;
}
