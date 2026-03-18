"use client";

import React, { useState } from "react";
import { X } from "lucide-react";
import type { Project } from "../data/projects";

type GalleryGridProps = {
  projects: Project[];
};

export function GalleryGrid({ projects }: GalleryGridProps) {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  return (
    <>
      <div className="gallery">
        {projects.map((project) => (
          <article key={project.id} className="galleryCard">
            <button
              type="button"
              className="galleryCard__button"
              onClick={() => setSelectedProject(project)}
              aria-label={`View details of ${project.title}`}
            >
              <img
                src={project.imageSrc}
                alt={project.imageAlt}
                width={600}
                height={400}
                loading="lazy"
                className="galleryCard__image"
              />
              <div className="galleryCard__overlay">
                <span className="galleryCard__category">{project.category}</span>
                <h3 className="galleryCard__title">{project.title}</h3>
              </div>
            </button>
          </article>
        ))}
      </div>

      {selectedProject && (
        <div
          className="lightbox"
          role="dialog"
          aria-modal="true"
          aria-labelledby="lightbox-title"
          onClick={() => setSelectedProject(null)}
        >
          <div
            className="lightbox__content"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              className="lightbox__close"
              onClick={() => setSelectedProject(null)}
              aria-label="Close lightbox"
            >
              <X size={24} />
            </button>

            <img
              src={selectedProject.imageSrc}
              alt={selectedProject.imageAlt}
              className="lightbox__image"
            />

            <div className="lightbox__info">
              <span className="lightbox__category">
                {selectedProject.category}
              </span>
              <h3 id="lightbox-title" className="lightbox__title">
                {selectedProject.title}
              </h3>
              <p className="lightbox__description">
                {selectedProject.description}
              </p>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
