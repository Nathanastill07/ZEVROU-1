"use client";

import React, { useState } from "react";
import { Send } from "lucide-react";

export function ContactForm() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    service: "",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
  };

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <form
      name="contact"
      method="POST"
      data-netlify="true"
      data-netlify-honeypot="bot-field"
      onSubmit={handleSubmit}
      className="contactForm"
    >
      <input type="hidden" name="form-name" value="contact" />
      <p hidden>
        <label>
          Don't fill this out: <input name="bot-field" />
        </label>
      </p>

      <div className="contactForm__row">
        <div className="contactForm__field">
          <label htmlFor="name" className="contactForm__label">
            Name <span className="contactForm__required">*</span>
          </label>
          <input
            type="text"
            id="name"
            name="name"
            required
            value={formData.name}
            onChange={handleChange}
            className="contactForm__input"
          />
        </div>

        <div className="contactForm__field">
          <label htmlFor="phone" className="contactForm__label">
            Phone <span className="contactForm__required">*</span>
          </label>
          <input
            type="tel"
            id="phone"
            name="phone"
            required
            value={formData.phone}
            onChange={handleChange}
            className="contactForm__input"
          />
        </div>
      </div>

      <div className="contactForm__field">
        <label htmlFor="email" className="contactForm__label">
          Email <span className="contactForm__required">*</span>
        </label>
        <input
          type="email"
          id="email"
          name="email"
          required
          value={formData.email}
          onChange={handleChange}
          className="contactForm__input"
        />
      </div>

      <div className="contactForm__field">
        <label htmlFor="service" className="contactForm__label">
          Service Required
        </label>
        <select
          id="service"
          name="service"
          value={formData.service}
          onChange={handleChange}
          className="contactForm__select"
        >
          <option value="">Please select...</option>
          <option value="plumbing">Plumbing</option>
          <option value="gasfitting">Gasfitting</option>
          <option value="drainage">Drainage</option>
          <option value="other">Other / Not sure</option>
        </select>
      </div>

      <div className="contactForm__field">
        <label htmlFor="message" className="contactForm__label">
          Message <span className="contactForm__required">*</span>
        </label>
        <textarea
          id="message"
          name="message"
          required
          rows={5}
          value={formData.message}
          onChange={handleChange}
          className="contactForm__textarea"
          placeholder="Please describe your plumbing, gas or drainage needs..."
        />
      </div>

      <button type="submit" className="btn btn--primary btn--large">
        <Send size={18} />
        Send Message
      </button>
    </form>
  );
}
