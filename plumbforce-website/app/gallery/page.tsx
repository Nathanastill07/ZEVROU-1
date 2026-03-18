import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { GalleryGrid } from "../../components/GalleryGrid";
import { projects } from "../../data/projects";

export const metadata: Metadata = {
  title: "Project Gallery - Recent Plumbing Work | PlumbForce W.A",
  description:
    "View our recent plumbing, gasfitting and drainage projects in Joondalup and northern suburbs. Quality workmanship from certified professionals.",
};

export default function GalleryPage() {
  return (
    <>
      <section className="section" style={{ background: "var(--color-neutral-light)" }}>
        <div className="container" style={{ maxWidth: "900px", textAlign: "center" }}>
          <h1 style={{ marginBottom: "calc(var(--spacing-unit) * 3)" }}>
            Project Gallery
          </h1>
          <p style={{ fontSize: "1.125rem", color: "#6b7280" }}>
            Take a look at some of our recent plumbing, gasfitting and drainage
            projects. Every job is completed to the highest standards with
            attention to detail and quality workmanship.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <GalleryGrid projects={projects} />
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
            Have a Project in Mind?
          </h2>
          <p
            style={{
              fontSize: "1.125rem",
              color: "#6b7280",
              marginBottom: "calc(var(--spacing-unit) * 4)",
            }}
          >
            Whether it's a small repair or a major renovation, we're here to
            help. Get in touch for a free, no-obligation quote.
          </p>
          <Link href="/contact/" className="btn btn--primary btn--large">
            Request a Quote
          </Link>
        </div>
      </section>
    </>
  );
}
