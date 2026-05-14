import { Phone, Mail, MapPin } from 'lucide-react';

const serviceLinks = [
  'Roof Painting',
  'Roof Restoration & Prep',
  'Tile Roof Painting',
  'Metal & Colorbond Roof Painting',
  'Broken Tile Repairs',
  'Pressure Washing',
  'Ridge Cap Repointing',
  'Priming, Sealing & Coating',
];

const areaLinks = [
  'Varsity Lakes',
  'Burleigh Heads',
  'Robina',
  'Mudgeeraba',
  'Coolangatta',
  'Palm Beach',
  'Broadbeach',
  'Southport',
  'Hope Island',
];

export default function Footer() {
  const scrollTo = (href: string) => {
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer className="bg-slate-950 text-slate-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="lg:col-span-1">
            <div className="mb-5">
              <img
                src="/577db680-5b08-4fa1-8b6f-de70d9adfe76.png"
                alt="Pro Master Roof Restorations"
                className="h-14 w-auto object-contain"
              />
            </div>
            <p className="text-slate-400 text-sm leading-relaxed mb-5">
              Gold Coast's trusted family-owned roof restoration specialists. Over 25 years of quality workmanship across the Gold Coast.
            </p>
            <div className="space-y-3">
              <a href="tel:0423638119" className="flex items-center gap-2 text-sm text-slate-300 hover:text-white transition-colors">
                <Phone size={14} className="text-brand-400 flex-shrink-0" />
                0423 638 119
              </a>
              <a href="mailto:Info@promasterau.com" className="flex items-center gap-2 text-sm text-slate-300 hover:text-white transition-colors">
                <Mail size={14} className="text-brand-400 flex-shrink-0" />
                Info@promasterau.com
              </a>
              <div className="flex items-start gap-2 text-sm text-slate-400">
                <MapPin size={14} className="text-brand-400 flex-shrink-0 mt-0.5" />
                <span>2/194 Varsity Parade, Varsity Lakes QLD 4227</span>
              </div>
            </div>
          </div>

          {/* Services */}
          <div>
            <h3 className="font-bold text-white text-sm uppercase tracking-wider mb-5">Our Services</h3>
            <ul className="space-y-2.5">
              {serviceLinks.map((s) => (
                <li key={s}>
                  <button
                    onClick={() => scrollTo('#services')}
                    className="text-slate-400 hover:text-white text-sm transition-colors"
                  >
                    {s}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Service Areas */}
          <div>
            <h3 className="font-bold text-white text-sm uppercase tracking-wider mb-5">Service Areas</h3>
            <ul className="space-y-2.5">
              {areaLinks.map((a) => (
                <li key={a}>
                  <span className="text-slate-400 text-sm">{a}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Quick links + CTA */}
          <div>
            <h3 className="font-bold text-white text-sm uppercase tracking-wider mb-5">Quick Links</h3>
            <ul className="space-y-2.5 mb-6">
              {[
                { label: 'Home', href: '#home' },
                { label: 'Services', href: '#services' },
                { label: 'Gallery', href: '#gallery' },
                { label: 'Reviews', href: '#reviews' },
                { label: 'FAQ', href: '#faq' },
                { label: 'Contact', href: '#contact' },
              ].map(({ label, href }) => (
                <li key={label}>
                  <button
                    onClick={() => scrollTo(href)}
                    className="text-slate-400 hover:text-white text-sm transition-colors"
                  >
                    {label}
                  </button>
                </li>
              ))}
            </ul>

            <div className="bg-brand-900/40 border border-brand-800/40 rounded-xl p-4">
              <div className="text-white font-bold text-sm mb-1">Roofs From $3,500</div>
              <div className="text-brand-300 text-xs mb-3">Free quote, no obligation</div>
              <a
                href="tel:0423638119"
                className="block w-full bg-brand-600 hover:bg-brand-700 text-white text-sm font-semibold text-center py-2.5 rounded-lg transition-colors"
              >
                Call Now: 0423 638 119
              </a>
            </div>
          </div>
        </div>
      </div>

      <div className="border-t border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="text-slate-500 text-sm text-center sm:text-left">
              &copy; {new Date().getFullYear()} Pro Master Roof Restorations. All rights reserved.
              <span className="mx-2">·</span>ABN 28 044 617 396
              <span className="mx-2">·</span>Lic. BLD 33984
            </div>
            <div className="flex items-center gap-4 text-slate-500 text-sm">
              <button className="hover:text-slate-300 transition-colors">Privacy Policy</button>
              <span>·</span>
              <button className="hover:text-slate-300 transition-colors">Terms & Conditions</button>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
