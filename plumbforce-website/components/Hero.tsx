import React from "react";
import Link from "next/link";
import { Phone } from "lucide-react";

type HeroProps = {
  heading: string;
  subheading: string;
  showTrustSignals?: boolean;
  imageSrc?: string;
  imageAlt?: string;
};

export function Hero({
  heading,
  subheading,
  showTrustSignals = true,
  imageSrc = "/images/hero-plumbforcewa.webp",
  imageAlt = "Professional plumber working in Joondalup, WA",
}: HeroProps) {
  return (
    <section className="hero" aria-labelledby="hero-heading">
      <div className="hero__inner">
        <div className="hero__copy">
          <p className="hero__kicker">Joondalup • Northern Suburbs • WA</p>
          <h1 id="hero-heading" className="hero__title">
            {heading}
          </h1>
          <p className="hero__subtitle">{subheading}</p>

          <div className="hero__actions">
            <Link href="/contact/" className="btn btn--primary btn--large">
              Request a Quote
            </Link>
            <a
              href="tel:+61417912736"
              className="btn btn--ghost btn--large"
            >
              <Phone size={20} />
              Call +61 417 912 736
            </a>
          </div>

          {showTrustSignals && (
            <ul className="hero__trust">
              <li>Licensed plumbing & gasfitting</li>
              <li>Certified plumbers & certified gasfitters</li>
              <li>Local family-owned business</li>
              <li>Over 15 years experience in WA</li>
            </ul>
          )}
        </div>

        <div className="hero__media">
          <img
            src={imageSrc}
            alt={imageAlt}
            width={1200}
            height={800}
            loading="eager"
            className="hero__image"
          />
        </div>
      </div>
    </section>
  );
}
