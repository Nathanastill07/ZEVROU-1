import React from "react";
import Link from "next/link";
import { Phone, Mail, MapPin } from "lucide-react";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="footer__inner">
        <div className="footer__grid">
          <div className="footer__col">
            <h3 className="footer__heading">PlumbForce W.A</h3>
            <p className="footer__text">
              Local family-owned business with over 15 years experience working
              in Western Australia. Certified plumbers and gasfitters serving
              Joondalup and the northern suburbs.
            </p>
            <p className="footer__licence">
              Licence: <strong>UNSPECIFIED</strong>
            </p>
          </div>

          <div className="footer__col">
            <h3 className="footer__heading">Quick Links</h3>
            <ul className="footer__links">
              <li>
                <Link href="/services/">Services</Link>
              </li>
              <li>
                <Link href="/about/">About Us</Link>
              </li>
              <li>
                <Link href="/reviews/">Reviews</Link>
              </li>
              <li>
                <Link href="/gallery/">Gallery</Link>
              </li>
              <li>
                <Link href="/faq/">FAQ</Link>
              </li>
              <li>
                <Link href="/contact/">Contact</Link>
              </li>
            </ul>
          </div>

          <div className="footer__col">
            <h3 className="footer__heading">Services</h3>
            <ul className="footer__links">
              <li>
                <Link href="/services/#plumbing">Plumbing</Link>
              </li>
              <li>
                <Link href="/services/#gasfitting">Gasfitting</Link>
              </li>
              <li>
                <Link href="/services/#drainage">Drainage</Link>
              </li>
            </ul>
          </div>

          <div className="footer__col">
            <h3 className="footer__heading">Contact Us</h3>
            <ul className="footer__contact">
              <li>
                <Phone size={18} />
                <a href="tel:+61417912736">+61 417 912 736</a>
              </li>
              <li>
                <Mail size={18} />
                <span>UNSPECIFIED</span>
              </li>
              <li>
                <MapPin size={18} />
                <span>Joondalup, WA</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="footer__bottom">
          <p className="footer__copyright">
            &copy; {currentYear} PlumbForce W.A. All rights reserved.
          </p>
          <p className="footer__area">
            Serving Joondalup and surrounding northern suburbs. Available across
            WA for suitable jobs.
          </p>
        </div>
      </div>
    </footer>
  );
}
