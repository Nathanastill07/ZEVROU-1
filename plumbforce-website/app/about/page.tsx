import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { CircleCheck as CheckCircle, Award, Users, Clock } from "lucide-react";

export const metadata: Metadata = {
  title: "About Us - Local Family-Owned Plumbing Business | PlumbForce W.A",
  description:
    "Learn about PlumbForce W.A - a local family-owned plumbing and gasfitting business with over 15 years experience serving Joondalup and northern suburbs of Perth.",
};

export default function AboutPage() {
  const values = [
    {
      icon: <Award size={32} />,
      title: "Certified & Licensed",
      description:
        "All our plumbers and gasfitters are fully certified and licensed to work in Western Australia.",
    },
    {
      icon: <Users size={32} />,
      title: "Family Owned",
      description:
        "We're a local family-owned business that treats every customer like part of our extended family.",
    },
    {
      icon: <Clock size={32} />,
      title: "15+ Years Experience",
      description:
        "Over 15 years of experience working across Western Australia means we've seen it all.",
    },
    {
      icon: <CheckCircle size={32} />,
      title: "Quality Guaranteed",
      description:
        "We stand behind our work with comprehensive warranties and a commitment to quality.",
    },
  ];

  return (
    <>
      <section className="section" style={{ background: "var(--color-neutral-light)" }}>
        <div className="container" style={{ maxWidth: "900px", textAlign: "center" }}>
          <h1 style={{ marginBottom: "calc(var(--spacing-unit) * 3)" }}>
            About PlumbForce W.A
          </h1>
          <p style={{ fontSize: "1.125rem", color: "#6b7280", lineHeight: 1.7 }}>
            We're a local family-owned plumbing and gasfitting business based in
            Joondalup, proudly serving the northern suburbs of Perth for over 15
            years.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container" style={{ maxWidth: "900px" }}>
          <div
            style={{
              display: "grid",
              gap: "calc(var(--spacing-unit) * 6)",
            }}
          >
            <div>
              <h2
                style={{
                  color: "var(--color-primary)",
                  marginBottom: "calc(var(--spacing-unit) * 3)",
                }}
              >
                Our Story
              </h2>
              <div style={{ color: "#4b5563", lineHeight: 1.7, fontSize: "1.0625rem" }}>
                <p style={{ marginBottom: "calc(var(--spacing-unit) * 2)" }}>
                  PlumbForce W.A was established with a simple goal: to provide
                  reliable, high-quality plumbing and gasfitting services to the
                  people of Joondalup and the broader Perth northern suburbs.
                </p>
                <p style={{ marginBottom: "calc(var(--spacing-unit) * 2)" }}>
                  With over 15 years of experience working in Western Australia,
                  we've built our reputation on professionalism, quality
                  workmanship, and honest communication. As a local family-owned
                  business, we understand the importance of trust when it comes
                  to work in your home or business.
                </p>
                <p>
                  We specialise in plumbing maintenance and renovations, and our
                  team of certified plumbers and gasfitters are equipped to
                  handle everything from routine repairs to complex installations.
                  Every job matters to us, whether it's a leaking tap or a
                  complete bathroom renovation.
                </p>
              </div>
            </div>

            <div>
              <h2
                style={{
                  color: "var(--color-primary)",
                  marginBottom: "calc(var(--spacing-unit) * 3)",
                }}
              >
                Why Choose PlumbForce W.A?
              </h2>
              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
                  gap: "calc(var(--spacing-unit) * 4)",
                }}
              >
                {values.map((value) => (
                  <div key={value.title}>
                    <div
                      style={{
                        color: "var(--color-accent)",
                        marginBottom: "calc(var(--spacing-unit) * 2)",
                      }}
                    >
                      {value.icon}
                    </div>
                    <h3
                      style={{
                        fontSize: "1.125rem",
                        marginBottom: "calc(var(--spacing-unit) * 1)",
                        color: "var(--color-primary)",
                      }}
                    >
                      {value.title}
                    </h3>
                    <p style={{ color: "#6b7280", lineHeight: 1.6 }}>
                      {value.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <h2
                style={{
                  color: "var(--color-primary)",
                  marginBottom: "calc(var(--spacing-unit) * 3)",
                }}
              >
                Our Commitment to You
              </h2>
              <ul
                style={{
                  listStyle: "none",
                  display: "flex",
                  flexDirection: "column",
                  gap: "calc(var(--spacing-unit) * 2)",
                }}
              >
                {[
                  "Arrive on time for all scheduled appointments",
                  "Provide transparent, fair pricing with no hidden fees",
                  "Communicate clearly throughout the entire process",
                  "Leave your property clean and tidy after every job",
                  "Stand behind our work with comprehensive warranties",
                  "Respect your home or business at all times",
                ].map((commitment) => (
                  <li
                    key={commitment}
                    style={{
                      paddingLeft: "calc(var(--spacing-unit) * 3)",
                      position: "relative",
                      color: "#4b5563",
                      fontSize: "1.0625rem",
                    }}
                  >
                    <span
                      style={{
                        position: "absolute",
                        left: 0,
                        color: "var(--color-accent)",
                        fontWeight: 700,
                        top: "2px",
                      }}
                    >
                      ✓
                    </span>
                    {commitment}
                  </li>
                ))}
              </ul>
            </div>
          </div>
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
            Work With a Team You Can Trust
          </h2>
          <p
            style={{
              fontSize: "1.125rem",
              color: "#6b7280",
              marginBottom: "calc(var(--spacing-unit) * 4)",
            }}
          >
            Experience the PlumbForce W.A difference. Contact us today to discuss
            your plumbing, gasfitting or drainage needs.
          </p>
          <Link href="/contact/" className="btn btn--primary btn--large">
            Get in Touch
          </Link>
        </div>
      </section>
    </>
  );
}
