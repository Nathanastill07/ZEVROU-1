"use client";

import React, { useState } from "react";
import { ChevronDown } from "lucide-react";
import type { FAQ } from "../data/faqs";

type FAQAccordionProps = {
  faqs: FAQ[];
};

export function FAQAccordion({ faqs }: FAQAccordionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <div className="faqAccordion">
      {faqs.map((faq, index) => (
        <div
          key={index}
          className={`faqItem ${openIndex === index ? "faqItem--open" : ""}`}
        >
          <button
            type="button"
            className="faqItem__button"
            onClick={() => toggleFAQ(index)}
            aria-expanded={openIndex === index}
            aria-controls={`faq-answer-${index}`}
          >
            <span className="faqItem__question">{faq.question}</span>
            <ChevronDown
              size={20}
              className="faqItem__icon"
              aria-hidden="true"
            />
          </button>
          <div
            id={`faq-answer-${index}`}
            className="faqItem__answer"
            hidden={openIndex !== index}
          >
            <p>{faq.answer}</p>
          </div>
        </div>
      ))}
    </div>
  );
}
