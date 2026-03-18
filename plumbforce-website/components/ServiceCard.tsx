import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { Service } from "../data/services";

type ServiceCardProps = {
  service: Service;
  featured?: boolean;
};

export function ServiceCard({ service, featured = false }: ServiceCardProps) {
  return (
    <article className={`serviceCard ${featured ? "serviceCard--featured" : ""}`}>
      <h3 className="serviceCard__title">{service.name}</h3>
      <p className="serviceCard__desc">{service.description}</p>

      {service.bullets && service.bullets.length > 0 && (
        <ul className="serviceCard__list">
          {service.bullets.slice(0, featured ? 5 : 3).map((bullet) => (
            <li key={bullet}>{bullet}</li>
          ))}
        </ul>
      )}

      <Link href="/contact/" className="serviceCard__link">
        Get a Quote <ArrowRight size={16} />
      </Link>
    </article>
  );
}
