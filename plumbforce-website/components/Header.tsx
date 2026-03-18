"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Phone, Menu, X } from "lucide-react";

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navigation = [
    { name: "Home", href: "/" },
    { name: "Services", href: "/services/" },
    { name: "About", href: "/about/" },
    { name: "Reviews", href: "/reviews/" },
    { name: "Gallery", href: "/gallery/" },
    { name: "FAQ", href: "/faq/" },
    { name: "Contact", href: "/contact/" },
  ];

  return (
    <header className="header">
      <div className="header__inner">
        <Link href="/" className="header__logo">
          <span className="header__logo-text">PlumbForce W.A</span>
        </Link>

        <nav className="header__nav" aria-label="Main navigation">
          <ul className="header__nav-list">
            {navigation.map((item) => (
              <li key={item.name}>
                <Link href={item.href} className="header__nav-link">
                  {item.name}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <a
          href="tel:+61417912736"
          className="header__cta"
          aria-label="Call PlumbForce W.A"
        >
          <Phone size={18} />
          <span className="header__cta-text">Call Now</span>
        </a>

        <button
          type="button"
          className="header__mobile-toggle"
          aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
          aria-expanded={mobileMenuOpen}
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {mobileMenuOpen && (
        <div className="header__mobile-menu">
          <nav aria-label="Mobile navigation">
            <ul className="header__mobile-list">
              {navigation.map((item) => (
                <li key={item.name}>
                  <Link
                    href={item.href}
                    className="header__mobile-link"
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <a
            href="tel:+61417912736"
            className="btn btn--primary btn--block"
            onClick={() => setMobileMenuOpen(false)}
          >
            <Phone size={18} />
            Call +61 417 912 736
          </a>
        </div>
      )}
    </header>
  );
}
