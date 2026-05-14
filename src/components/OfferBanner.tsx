import { ArrowRight, Phone, CheckCircle } from 'lucide-react';

const inclusions = [
  'Full roof inspection',
  'Broken tile repairs',
  'Pressure washing',
  'Ridge cap repointing',
  'Priming & sealing',
  'Final membrane coat',
];

export default function OfferBanner() {
  return (
    <section className="relative py-20 overflow-hidden">
      <div className="absolute inset-0">
        <img
          src="/4bdc77b1-7b16-4e6b-bf37-2cf2b4a19c35.jpg"
          alt="Freshly painted roof on Gold Coast home"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-slate-900/88" />
      </div>

      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <span className="inline-block bg-brand-600/30 border border-brand-400/40 text-brand-200 text-sm font-semibold px-4 py-1.5 rounded-full mb-6">
              All Preparation Included
            </span>
            <h2
              className="text-4xl sm:text-5xl font-bold text-white mb-4"
              style={{ fontFamily: 'Poppins, sans-serif' }}
            >
              Roof Painting from <span className="text-brand-400">$3,500</span>
            </h2>
            <p className="text-slate-200 text-lg leading-relaxed mb-8">
              That price includes everything — not just paint. We repair, clean, treat, prime and seal your roof before the final coat goes on.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <button
                onClick={() => document.querySelector('#quote')?.scrollIntoView({ behavior: 'smooth' })}
                className="flex items-center justify-center gap-2 bg-brand-600 hover:bg-brand-700 text-white px-7 py-4 rounded-xl font-bold text-base transition-all duration-200 shadow-lg hover:-translate-y-0.5"
              >
                Get a Free Quote
                <ArrowRight size={18} />
              </button>
              <a
                href="tel:0423638119"
                className="flex items-center justify-center gap-2 bg-white/10 hover:bg-white/20 border border-white/30 text-white px-7 py-4 rounded-xl font-bold text-base transition-all duration-200 hover:-translate-y-0.5"
              >
                <Phone size={18} />
                Call 0423 638 119
              </a>
            </div>
          </div>

          <div className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-2xl p-7">
            <h3 className="text-white font-bold text-lg mb-5" style={{ fontFamily: 'Poppins, sans-serif' }}>
              Every job includes:
            </h3>
            <ul className="space-y-3">
              {inclusions.map((item) => (
                <li key={item} className="flex items-center gap-3 text-slate-100">
                  <CheckCircle size={18} className="text-brand-400 flex-shrink-0" />
                  <span className="text-sm font-medium">{item}</span>
                </li>
              ))}
            </ul>
            <div className="mt-6 pt-5 border-t border-white/20">
              <p className="text-slate-300 text-xs">
                Lic. BLD 33984 &nbsp;·&nbsp; ABN 28 044 617 396 &nbsp;·&nbsp; Fully Insured
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
