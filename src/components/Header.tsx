import { useState, useEffect } from 'react';
import { Menu, X, Phone } from 'lucide-react';

const navLinks = [
  { label: 'Home', href: '#home' },
  { label: 'Services', href: '#services' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Reviews', href: '#reviews' },
  { label: 'FAQ', href: '#faq' },
  { label: 'Contact', href: '#contact' },
];

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleNav = (href: string) => {
    setMenuOpen(false);
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled ? 'bg-white shadow-lg' : 'bg-white/95 backdrop-blur-sm shadow-sm'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 lg:h-20">
            {/* Logo */}
            <button
              onClick={() => handleNav('#home')}
              className="flex items-center group"
            >
              <img
                src="/577db680-5b08-4fa1-8b6f-de70d9adfe76.png"
                alt="Pro Master Roof Restorations logo"
                className="h-12 lg:h-14 w-auto object-contain"
              />
            </button>

            {/* Desktop Nav */}
            <nav className="hidden lg:flex items-center gap-1">
              {navLinks.map((link) => (
                <button
                  key={link.label}
                  onClick={() => handleNav(link.href)}
                  className="px-4 py-2 text-slate-700 hover:text-brand-600 font-medium text-sm transition-colors rounded-lg hover:bg-brand-50"
                >
                  {link.label}
                </button>
              ))}
            </nav>

            {/* Desktop CTA */}
            <div className="hidden lg:flex items-center gap-3">
              <a
                href="tel:0423638119"
                className="flex items-center gap-2 text-slate-800 font-semibold text-sm hover:text-brand-600 transition-colors"
              >
                <Phone size={16} />
                0423 638 119
              </a>
              <button
                onClick={() => handleNav('#quote')}
                className="bg-brand-600 text-white px-5 py-2.5 rounded-lg font-semibold text-sm hover:bg-brand-700 transition-colors"
              >
                Free Quote
              </button>
            </div>

            {/* Mobile Controls */}
            <div className="flex lg:hidden items-center gap-3">
              <a
                href="tel:0423638119"
                className="flex items-center gap-1.5 bg-brand-600 text-white px-3 py-2 rounded-lg text-sm font-semibold"
              >
                <Phone size={14} />
                Call Now
              </a>
              <button
                onClick={() => setMenuOpen(!menuOpen)}
                className="p-2 text-slate-700 hover:text-brand-600 transition-colors"
                aria-label="Toggle menu"
              >
                {menuOpen ? <X size={24} /> : <Menu size={24} />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        {menuOpen && (
          <div className="lg:hidden bg-white border-t border-slate-100 shadow-lg">
            <div className="px-4 py-3 space-y-1">
              {navLinks.map((link) => (
                <button
                  key={link.label}
                  onClick={() => handleNav(link.href)}
                  className="block w-full text-left px-4 py-3 text-slate-700 hover:text-brand-700 hover:bg-brand-50 font-medium rounded-lg transition-colors"
                >
                  {link.label}
                </button>
              ))}
              <div className="pt-2 pb-1">
                <button
                  onClick={() => handleNav('#quote')}
                  className="w-full bg-brand-600 text-white px-4 py-3 rounded-lg font-semibold text-sm"
                >
                  Get a Free Quote
                </button>
              </div>
            </div>
          </div>
        )}
      </header>
    </>
  );
}
