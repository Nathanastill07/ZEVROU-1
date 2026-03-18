import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { FAQAccordion } from "../../components/FAQAccordion";
import { faqs } from "../../data/faqs";
import { Phone } from "lucide-react";

export const metadata: Metadata = {
  title: "Frequently Asked Questions | PlumbForce W.A",
  description:
    "Find answers to common questions about our plumbing, gasfitting and drainage services in Joondalup. Learn about licencing, service areas, pricing and more.",
};

export default function FAQPage() {
  return (
    <>
      <section className="section" style={{ background: "var(--color-neutral-light)" }}>
        <div className="container" style={{ maxWidth: "900px", textAlign: "center" }}>
          <h1 style={{ marginBottom: "calc(var(--spacing-unit) * 3)" }}>
            Frequently Asked Questions
          </h1>
          <p style={{ fontSize: "1.125rem", color: "#6b7280" }}>
            Got questions? We've got answers. If you can't find what you're
            looking for, feel free to give us a call.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container" style={{ maxWidth: "900px" }}>
          <FAQAccordion faqs={faqs} />
        </div>
      </section>

      <section
        className="section"
        style={{
          background: "var(--color-primary)",
          color: "#ffffff",
          textAlign: "center",
        }}
      >
        <div className="container" style={{ maxWidth: "700px" }}>
          <h2 style={{ color: "#ffffff", marginBottom: "calc(var(--spacing-unit) * 3)" }}>
            Still Have Questions?
          </h2>
          <p
            style={{
              fontSize: "1.125rem",
              marginBottom: "calc(var(--spacing-unit) * 4)",
              color: "rgba(255, 255, 255, 0.9)",
            }}
          >
            We're here to help. Give us a call or send us a message and we'll be
            happy to answer any questions you have.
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
              href="tel:+61417912736"
              className="btn btn--primary btn--large"
              style={{ background: "var(--color-accent)" }}
            >
              <Phone size={20} />
              Call +61 417 912 736
            </a>
            <Link
              href="/contact/"
              className="btn btn--ghost btn--large"
              style={{ borderColor: "#ffffff", color: "#ffffff" }}
            >
              Send a Message
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
