"use client";

import React, { useState, useMemo } from "react";
import { ChevronLeft, ChevronRight, Star } from "lucide-react";
import type { Review } from "../data/testimonials";

type ReviewsCarouselProps = {
  reviews: Review[];
};

export function ReviewsCarousel({ reviews }: ReviewsCarouselProps) {
  const [index, setIndex] = useState(0);
  const safeReviews = useMemo(() => reviews.filter(Boolean), [reviews]);

  const current = safeReviews[index] ?? safeReviews[0];

  function prev() {
    setIndex((i) => (i - 1 + safeReviews.length) % safeReviews.length);
  }

  function next() {
    setIndex((i) => (i + 1) % safeReviews.length);
  }

  if (!current) return null;

  return (
    <section className="reviews" aria-labelledby="reviews-heading">
      <div className="reviews__header">
        <h2 id="reviews-heading" className="reviews__title">
          What Our Customers Say
        </h2>
        <div className="reviews__controls">
          <button
            type="button"
            onClick={prev}
            aria-label="Previous review"
            className="reviews__button"
          >
            <ChevronLeft size={24} />
          </button>
          <span className="reviews__counter">
            {index + 1} / {safeReviews.length}
          </span>
          <button
            type="button"
            onClick={next}
            aria-label="Next review"
            className="reviews__button"
          >
            <ChevronRight size={24} />
          </button>
        </div>
      </div>

      <div
        className="reviews__slide"
        role="group"
        aria-roledescription="slide"
        aria-label={`Review ${index + 1} of ${safeReviews.length}`}
      >
        <div className="reviewCard">
          <div className="reviewCard__stars">
            {[...Array(5)].map((_, i) => (
              <Star key={i} size={20} fill="currentColor" />
            ))}
          </div>
          <blockquote className="reviewCard__quote">"{current.body}"</blockquote>
          <div className="reviewCard__footer">
            <p className="reviewCard__author">{current.author}</p>
            <p className="reviewCard__source">{current.sourceLabel}</p>
          </div>
        </div>
      </div>

      {current.ratingValue && current.datePublished && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Review",
              reviewBody: current.body,
              datePublished: current.datePublished,
              reviewRating: {
                "@type": "Rating",
                ratingValue: current.ratingValue,
                bestRating: 5,
                worstRating: 1,
              },
              author: { "@type": "Person", name: current.author },
              itemReviewed: {
                "@type": "LocalBusiness",
                name: "PlumbForce W.A",
              },
            }),
          }}
        />
      )}
    </section>
  );
}
