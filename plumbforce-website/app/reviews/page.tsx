import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { Star, ExternalLink } from "lucide-react";
import { testimonials } from "../../data/testimonials";

export const metadata: Metadata = {
  title: "Customer Reviews & Testimonials | PlumbForce W.A",
  description:
    "Read what our customers say about our plumbing, gasfitting and drainage services in Joondalup. Trusted local plumbers with verified reviews.",
};

export default function ReviewsPage() {
  return (
    <>
      <section className="section" style={{ background: "var(--color-neutral-light)" }}>
        <div className="container" style={{ maxWidth: "900px", textAlign: "center" }}>
          <h1 style={{ marginBottom: "calc(var(--spacing-unit) * 3)" }}>
            Customer Reviews
          </h1>
          <p style={{ fontSize: "1.125rem", color: "#6b7280" }}>
            Don't just take our word for it. Here's what our customers have to
            say about their experience with PlumbForce W.A.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container" style={{ maxWidth: "900px" }}>
          <h2
            style={{
              marginBottom: "calc(var(--spacing-unit) * 4)",
              textAlign: "center",
            }}
          >
            Customer Testimonials
          </h2>
          <div
            style={{
              display: "grid",
              gap: "calc(var(--spacing-unit) * 4)",
              gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
            }}
          >
            {testimonials.map((review, index) => (
              <article
                key={index}
                style={{
                  background: "#ffffff",
                  border: "2px solid #e5e7eb",
                  borderRadius: "8px",
                  padding: "calc(var(--spacing-unit) * 4)",
                }}
              >
                <div
                  style={{
                    display: "flex",
                    gap: "calc(var(--spacing-unit) * 0.5)",
                    color: "var(--color-accent)",
                    marginBottom: "calc(var(--spacing-unit) * 2)",
                  }}
                >
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} size={18} fill="currentColor" />
                  ))}
                </div>
                <blockquote
                  style={{
                    fontSize: "1.0625rem",
                    lineHeight: 1.6,
                    marginBottom: "calc(var(--spacing-unit) * 2)",
                    color: "#4b5563",
                  }}
                >
                  "{review.body}"
                </blockquote>
                <footer>
                  <p
                    style={{
                      fontWeight: 600,
                      color: "var(--color-primary)",
                    }}
                  >
                    {review.author}
                  </p>
                  <p
                    style={{
                      fontSize: "0.875rem",
                      color: "#9ca3af",
                    }}
                  >
                    {review.sourceLabel}
                  </p>
                </footer>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section
        className="section"
        style={{
          background: "var(--color-primary)",
          color: "#ffffff",
        }}
      >
        <div className="container" style={{ maxWidth: "800px", textAlign: "center" }}>
          <h2 style={{ color: "#ffffff", marginBottom: "calc(var(--spacing-unit) * 3)" }}>
            Google Reviews
          </h2>
          <p
            style={{
              fontSize: "1.125rem",
              marginBottom: "calc(var(--spacing-unit) * 4)",
              color: "rgba(255, 255, 255, 0.9)",
            }}
          >
            We're proud of the feedback we've received from our customers on
            Google. Read our reviews or leave your own if you've worked with us.
          </p>
          <div
            style={{
              display: "flex",
              gap: "calc(var(--spacing-unit) * 2)",
              justifyContent: "center",
              flexWrap: "wrap",
            }}
          >
            <a
              href="UNSPECIFIED"
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn--primary btn--large"
              style={{ background: "var(--color-accent)" }}
            >
              <ExternalLink size={18} />
              Read Google Reviews
            </a>
            <a
              href="UNSPECIFIED"
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn--ghost btn--large"
              style={{ borderColor: "#ffffff", color: "#ffffff" }}
            >
              Leave a Review
            </a>
          </div>
          <p
            style={{
              fontSize: "0.875rem",
              color: "rgba(255, 255, 255, 0.7)",
              marginTop: "calc(var(--spacing-unit) * 3)",
            }}
          >
            Note: Google review links are UNSPECIFIED. Please replace with your
            actual Google Business Profile review links.
          </p>
        </div>
      </section>

      <section
        className="section"
        style={{
          background: "var(--color-neutral-light)",
          textAlign: "center",
        }}
      >
        <div className="container" style={{ maxWidth: "700px" }}>
          <h2 style={{ marginBottom: "calc(var(--spacing-unit) * 3)" }}>
            Ready to Experience Our Service?
          </h2>
          <p
            style={{
              fontSize: "1.125rem",
              color: "#6b7280",
              marginBottom: "calc(var(--spacing-unit) * 4)",
            }}
          >
            Join the many satisfied customers who trust PlumbForce W.A for their
            plumbing, gasfitting and drainage needs.
          </p>
          <Link href="/contact/" className="btn btn--primary btn--large">
            Get a Free Quote
          </Link>
        </div>
      </section>
    </>
  );
}
