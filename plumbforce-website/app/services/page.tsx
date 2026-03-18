import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { services } from "../../data/services";
import { Phone } from "lucide-react";

export const metadata: Metadata = {
  title: "Plumbing, Gasfitting & Drainage Services | PlumbForce W.A",
  description:
    "Professional plumbing, gasfitting and drainage services in Joondalup. Certified plumbers for renovations, repairs, hot water systems, gas installations and drain unblocking.",
};

export default function ServicesPage() {
  return (
    <>
      <section className="section" style={{ background: "var(--color-neutral-light)" }}>
        <div className="container" style={{ maxWidth: "900px", textAlign: "center" }}>
          <h1 style={{ marginBottom: "calc(var(--spacing-unit) * 3)" }}>
            Our Services
          </h1>
          <p style={{ fontSize: "1.125rem", color: "#6b7280" }}>
            PlumbForce W.A provides comprehensive plumbing, gasfitting and
            drainage services across Joondalup and the northern suburbs. All
            work is completed by certified professionals to the highest
            standards.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container" style={{ maxWidth: "1000px" }}>
          <div style={{ display: "flex", flexDirection: "column", gap: "calc(var(--spacing-unit) * 8)" }}>
            {services.map((service) => (
              <article key={service.slug} id={service.slug}>
                <div
                  style={{
                    display: "grid",
                    gap: "calc(var(--spacing-unit) * 4)",
                    alignItems: "start",
                  }}
                >
                  <div>
                    <h2
                      style={{
                        color: "var(--color-primary)",
                        marginBottom: "calc(var(--spacing-unit) * 2)",
                      }}
                    >
                      {service.name}
                    </h2>
                    <p
                      style={{
                        fontSize: "1.0625rem",
                        color: "#6b7280",
                        marginBottom: "calc(var(--spacing-unit) * 3)",
                        lineHeight: 1.7,
                      }}
                    >
                      {service.details}
                    </p>

                    <h3
                      style={{
                        fontSize: "1.125rem",
                        marginBottom: "calc(var(--spacing-unit) * 2)",
                        color: "var(--color-primary)",
                      }}
                    >
                      What We Offer
                    </h3>
                    <ul
                      style={{
                        listStyle: "none",
                        display: "grid",
                        gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
                        gap: "calc(var(--spacing-unit) * 1.5)",
                        marginBottom: "calc(var(--spacing-unit) * 4)",
                      }}
                    >
                      {service.bullets.map((bullet) => (
                        <li
                          key={bullet}
                          style={{
                            paddingLeft: "calc(var(--spacing-unit) * 3)",
                            position: "relative",
                            color: "#4b5563",
                          }}
                        >
                          <span
                            style={{
                              position: "absolute",
                              left: 0,
                              color: "var(--color-accent)",
                              fontWeight: 700,
                              fontSize: "1.25rem",
                            }}
                          >
                            •
                          </span>
                          {bullet}
                        </li>
                      ))}
                    </ul>

                    <Link href="/contact/" className="btn btn--primary">
                      Get a Quote for {service.name}
                    </Link>
                  </div>
                </div>

                {service.slug !== services[services.length - 1].slug && (
                  <hr
                    style={{
                      border: "none",
                      borderTop: "2px solid #e5e7eb",
                      marginTop: "calc(var(--spacing-unit) * 8)",
                    }}
                  />
                )}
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
          textAlign: "center",
        }}
      >
        <div className="container" style={{ maxWidth: "700px" }}>
          <h2 style={{ color: "#ffffff", marginBottom: "calc(var(--spacing-unit) * 3)" }}>
            Need a Plumber, Gasfitter or Drainage Expert?
          </h2>
          <p style={{ fontSize: "1.125rem", marginBottom: "calc(var(--spacing-unit) * 4)", color: "rgba(255, 255, 255, 0.9)" }}>
            Call us now for prompt, professional service or request a free quote
            online.
          </p>
          <div style={{ display: "flex", gap: "calc(var(--spacing-unit) * 2)", justifyContent: "center", flexWrap: "wrap" }}>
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
              Request a Quote
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
