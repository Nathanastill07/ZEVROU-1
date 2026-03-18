import React from "react";
import type { Metadata } from "next";
import { Phone, Mail, MapPin, Clock } from "lucide-react";
import { ContactForm } from "../../components/ContactForm";

export const metadata: Metadata = {
  title: "Contact Us - Get a Free Quote | PlumbForce W.A",
  description:
    "Contact PlumbForce W.A for plumbing, gasfitting and drainage services in Joondalup. Call +61 417 912 736 or request a free quote online.",
};

export default function ContactPage() {
  return (
    <>
      <section className="section" style={{ background: "var(--color-neutral-light)" }}>
        <div className="container" style={{ maxWidth: "900px", textAlign: "center" }}>
          <h1 style={{ marginBottom: "calc(var(--spacing-unit) * 3)" }}>
            Get in Touch
          </h1>
          <p style={{ fontSize: "1.125rem", color: "#6b7280" }}>
            Ready to get started? Contact us today for a free quote or to discuss
            your plumbing, gasfitting or drainage needs.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div
            style={{
              display: "grid",
              gap: "calc(var(--spacing-unit) * 8)",
              maxWidth: "1100px",
              margin: "0 auto",
            }}
          >
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
                gap: "calc(var(--spacing-unit) * 4)",
              }}
            >
              <div
                style={{
                  background: "#ffffff",
                  padding: "calc(var(--spacing-unit) * 4)",
                  border: "2px solid #e5e7eb",
                  borderRadius: "8px",
                  textAlign: "center",
                }}
              >
                <div
                  style={{
                    width: "60px",
                    height: "60px",
                    background: "var(--color-neutral-light)",
                    borderRadius: "50%",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    margin: "0 auto calc(var(--spacing-unit) * 2)",
                    color: "var(--color-accent)",
                  }}
                >
                  <Phone size={28} />
                </div>
                <h3
                  style={{
                    fontSize: "1.125rem",
                    marginBottom: "calc(var(--spacing-unit) * 1)",
                    color: "var(--color-primary)",
                  }}
                >
                  Phone
                </h3>
                <a
                  href="tel:+61417912736"
                  style={{
                    color: "var(--color-accent)",
                    textDecoration: "none",
                    fontWeight: 600,
                    fontSize: "1.0625rem",
                  }}
                >
                  +61 417 912 736
                </a>
              </div>

              <div
                style={{
                  background: "#ffffff",
                  padding: "calc(var(--spacing-unit) * 4)",
                  border: "2px solid #e5e7eb",
                  borderRadius: "8px",
                  textAlign: "center",
                }}
              >
                <div
                  style={{
                    width: "60px",
                    height: "60px",
                    background: "var(--color-neutral-light)",
                    borderRadius: "50%",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    margin: "0 auto calc(var(--spacing-unit) * 2)",
                    color: "var(--color-accent)",
                  }}
                >
                  <Mail size={28} />
                </div>
                <h3
                  style={{
                    fontSize: "1.125rem",
                    marginBottom: "calc(var(--spacing-unit) * 1)",
                    color: "var(--color-primary)",
                  }}
                >
                  Email
                </h3>
                <p style={{ color: "#6b7280" }}>UNSPECIFIED</p>
              </div>

              <div
                style={{
                  background: "#ffffff",
                  padding: "calc(var(--spacing-unit) * 4)",
                  border: "2px solid #e5e7eb",
                  borderRadius: "8px",
                  textAlign: "center",
                }}
              >
                <div
                  style={{
                    width: "60px",
                    height: "60px",
                    background: "var(--color-neutral-light)",
                    borderRadius: "50%",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    margin: "0 auto calc(var(--spacing-unit) * 2)",
                    color: "var(--color-accent)",
                  }}
                >
                  <MapPin size={28} />
                </div>
                <h3
                  style={{
                    fontSize: "1.125rem",
                    marginBottom: "calc(var(--spacing-unit) * 1)",
                    color: "var(--color-primary)",
                  }}
                >
                  Location
                </h3>
                <p style={{ color: "#6b7280" }}>
                  Joondalup, WA
                  <br />
                  Northern Suburbs
                </p>
              </div>

              <div
                style={{
                  background: "#ffffff",
                  padding: "calc(var(--spacing-unit) * 4)",
                  border: "2px solid #e5e7eb",
                  borderRadius: "8px",
                  textAlign: "center",
                }}
              >
                <div
                  style={{
                    width: "60px",
                    height: "60px",
                    background: "var(--color-neutral-light)",
                    borderRadius: "50%",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    margin: "0 auto calc(var(--spacing-unit) * 2)",
                    color: "var(--color-accent)",
                  }}
                >
                  <Clock size={28} />
                </div>
                <h3
                  style={{
                    fontSize: "1.125rem",
                    marginBottom: "calc(var(--spacing-unit) * 1)",
                    color: "var(--color-primary)",
                  }}
                >
                  Hours
                </h3>
                <p style={{ color: "#6b7280" }}>UNSPECIFIED</p>
              </div>
            </div>

            <div>
              <h2
                style={{
                  textAlign: "center",
                  marginBottom: "calc(var(--spacing-unit) * 4)",
                }}
              >
                Request a Quote
              </h2>
              <ContactForm />
            </div>

            <div>
              <h2
                style={{
                  textAlign: "center",
                  marginBottom: "calc(var(--spacing-unit) * 4)",
                }}
              >
                Service Area
              </h2>
              <div
                style={{
                  background: "#ffffff",
                  border: "2px solid #e5e7eb",
                  borderRadius: "8px",
                  overflow: "hidden",
                  aspectRatio: "16 / 9",
                }}
              >
                <iframe
                  src="UNSPECIFIED"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="PlumbForce W.A service area map"
                />
              </div>
              <p
                style={{
                  textAlign: "center",
                  color: "#6b7280",
                  marginTop: "calc(var(--spacing-unit) * 2)",
                  fontSize: "0.875rem",
                }}
              >
                Note: Map embed URL is UNSPECIFIED. Please replace with your
                Google Maps embed code.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
