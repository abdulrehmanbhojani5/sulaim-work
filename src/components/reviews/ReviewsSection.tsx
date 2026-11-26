"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ExternalLink, Star } from "lucide-react";
import {
  getPublishedReviews,
  hasPublishedReviews,
  reviewsMeta,
} from "@/data/reviews";
import { SectionHeading } from "@/components/shared/SectionHeading";

export function ReviewsSection({
  limit,
  showHeader = true,
}: {
  limit?: number;
  showHeader?: boolean;
}) {
  const published = getPublishedReviews();
  const visible = typeof limit === "number" ? published.slice(0, limit) : published;

  return (
    <section className="section-pad bg-off-white">
      <div className="container-page">
        {showHeader ? (
          <SectionHeading
            eyebrow="Kind Words"
            title="What patients say"
            description="We only publish genuine patient feedback. Individual Google review texts are pending verified retrieval; the aggregate rating below is from Google Maps."
          />
        ) : null}

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mx-auto mt-10 max-w-2xl rounded-[1.75rem] border border-border bg-white p-8 text-center shadow-sm"
        >
          <div className="flex items-center justify-center gap-1 text-teal">
            {Array.from({ length: 5 }).map((_, i) => (
              <Star key={i} className="h-6 w-6 fill-current" />
            ))}
          </div>
          <p className="mt-4 text-4xl font-bold text-navy">
            {reviewsMeta.googleRating.toFixed(1)}
          </p>
          <p className="mt-2 text-muted">
            Based on {reviewsMeta.googleReviewCount} Google reviews
          </p>
          <a
            href={reviewsMeta.googleMapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary mt-6 inline-flex"
          >
            Read Reviews on Google
            <ExternalLink className="h-4 w-4" />
          </a>
        </motion.div>

        {hasPublishedReviews() ? (
          <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {visible.map((review, index) => (
              <motion.article
                key={review.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05 }}
                className="rounded-[1.5rem] border border-border bg-white p-6"
              >
                <div className="flex items-center gap-1 text-teal">
                  {Array.from({ length: review.rating }).map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-current" />
                  ))}
                </div>
                <p className="mt-4 text-sm leading-relaxed text-text">
                  “{review.text}”
                </p>
                <div className="mt-5 border-t border-border pt-4">
                  <p className="font-semibold text-navy">{review.author}</p>
                  <p className="text-xs text-muted">
                    {review.date} · {review.sourceLabel}
                  </p>
                </div>
              </motion.article>
            ))}
          </div>
        ) : (
          <p className="mx-auto mt-8 max-w-2xl text-center text-sm text-muted">
            Individual review quotes will appear here once provided by the
            client or retrieved with approval. Until then, please view authentic
            reviews on Google Maps.
          </p>
        )}

        {limit && hasPublishedReviews() ? (
          <div className="mt-8 text-center">
            <Link href="/reviews" className="btn-outline">
              View All Reviews
            </Link>
          </div>
        ) : null}
      </div>
    </section>
  );
}
