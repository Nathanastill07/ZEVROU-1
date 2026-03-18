import React from "react";
import Link from "next/link";
import { Hero } from "../components/Hero";
import { ServiceCard } from "../components/ServiceCard";
import { ReviewsCarousel } from "../components/ReviewsCarousel";
import { services } from "../data/services";
import { testimonials } from "../data/testimonials";
import { Phone } from "lucide-react";

export default function HomePage() {
  return (
    <>
      <Hero
        heading="Plumbing and Gas Experts in Joondalup"
        subheading="Reliable, high-quality plumbing, gasfitting and drainage services for residential and commercial customers. Local family-owned with over 15 years experience working in WA."
      />

      <section className="section">
        <div className="container">
          <div style={{ textAlign: "center", marginBottom: "calc(var(--spacing-unit) * 6)" }}>
            <h2 style={{ marginBottom: "calc(var(--spacing-unit) * 2)" }}>
              Our Services
            </h2>
            <p style={{ color: "#6b7280", maxWidth: "700px", margin: "0 auto" }}>
              Certified plumbers and gasfitters delivering professional services
              across Joondalup and the northern suburbs of Perth.
            </p>
          </div>

          <div
            style={{
              display: "grid",
              gap: "calc(var(--spacing-unit) * 4)",
              gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
            }}
          >
            {services.map((service) => (
              <ServiceCard key={service.slug} service={service} />
            ))}
          </div>

          <div style={{ textAlign: "center", marginTop: "calc(var(--spacing-unit) * 6)" }}>
            <Link href="/services/" className="btn btn--primary btn--large">
              View All Services
            </Link>
          </div>
        </div>
      </section>

      <ReviewsCarousel reviews={testimonials} />

      <section className="section" style={{ background: "var(--color-neutral-light)" }}>
        <div className="container">
          <div
            style={{
              maxWidth: "800px",
              margin: "0 auto",
              textAlign: "center",
            }}
          >
            <h2 style={{ marginBottom: "calc(var(--spacing-unit) * 3)" }}>
              Ready to Get Started?
            </h2>
            <p
              style={{
                color: "#6b7280",
                fontSize: "1.125rem",
                marginBottom: "calc(var(--spacing-unit) * 4)",
              }}
            >
              Contact us today for a free quote. We're here to help with all
              your plumbing, gas fitting and drainage needs.
            </p>
            <div
              style={{
                display: "flex",
                gap: "calc(var(--spacing-unit) * 2)",
                justifyContent: "center",
                flexWrap: "wrap",
              }}
            >
              <Link href="/contact/" className="btn btn--primary btn--large">
                Request a Quote
              </Link>
              <a href="tel:+61417912736" className="btn btn--ghost btn--large">
                <Phone size={20} />
                Call +61 417 912 736
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
