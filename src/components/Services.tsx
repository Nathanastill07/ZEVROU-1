import { Paintbrush, RefreshCw, Home } from 'lucide-react';

const services = [
  {
    icon: Paintbrush,
    title: 'Roof Painting',
    highlight: 'From $3,500',
    description:
      'A professional paint finish for your roof using high-quality membrane coatings built to handle the Queensland heat, UV and heavy rain. Every job includes full preparation — we never paint over a dirty or damaged roof.',
    points: [
      'Terracotta & concrete tile roofs',
      'Colorbond & metal roofs',
      'All prep work included',
      'Premium membrane coatings',
    ],
  },
  {
    icon: RefreshCw,
    title: 'Roof Restoration',
    highlight: 'Full Prep Included',
    description:
      'Roof restoration is the preparation process that makes the paint last. We inspect, repair, pressure wash, repoint ridge caps, prime and seal your roof before applying the final coating — so the result looks great and holds up for years.',
    points: [
      'Broken tile replacement',
      'Pressure washing & mould treatment',
      'Ridge cap repointing & rebedding',
      'Priming, sealing & final coat',
    ],
  },
  {
    icon: Home,
    title: 'Tile & Metal Roofs',
    highlight: 'All Roof Types',
    description:
      'We work on all common residential roof types across the Gold Coast — terracotta tiles, concrete tiles, Colorbond steel, corrugated iron and more. If you have a roof, we can paint it.',
    points: [
      'Terracotta & concrete tiles',
      'Colorbond steel',
      'Corrugated iron',
      'All Gold Coast suburbs',
    ],
  },
];

export default function Services() {
  const scrollToQuote = () => {
    document.querySelector('#quote')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="services" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <span className="inline-block text-brand-700 font-semibold text-sm uppercase tracking-wider mb-3">
            What We Do
          </span>
          <h2
            className="text-3xl sm:text-4xl font-bold text-slate-900 mb-4"
            style={{ fontFamily: 'Poppins, sans-serif' }}
          >
            Roof Painting & Restoration on the Gold Coast
          </h2>
          <p className="text-slate-600 text-lg max-w-2xl mx-auto">
            We specialise in one thing: painting roofs the right way. That means proper preparation, quality coatings, and a finish that lasts.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {services.map(({ icon: Icon, title, description, highlight, points }) => (
            <div
              key={title}
              className="group relative bg-white border border-slate-100 rounded-2xl p-8 hover:shadow-xl hover:border-brand-100 transition-all duration-300 hover:-translate-y-1"
            >
              <div className="absolute -top-3 right-5 bg-brand-600 text-white text-xs font-bold px-3 py-1 rounded-full">
                {highlight}
              </div>
              <div className="w-12 h-12 bg-brand-50 group-hover:bg-brand-100 rounded-xl flex items-center justify-center mb-5 transition-colors">
                <Icon size={24} className="text-brand-700" />
              </div>
              <h3 className="font-bold text-slate-900 text-xl mb-3" style={{ fontFamily: 'Poppins, sans-serif' }}>
                {title}
              </h3>
              <p className="text-slate-600 text-sm leading-relaxed mb-5">
                {description}
              </p>
              <ul className="space-y-2">
                {points.map((p) => (
                  <li key={p} className="flex items-center gap-2 text-sm text-slate-700">
                    <span className="w-1.5 h-1.5 rounded-full bg-brand-600 flex-shrink-0" />
                    {p}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <button
            onClick={scrollToQuote}
            className="inline-flex items-center gap-2 bg-slate-900 hover:bg-slate-800 text-white px-8 py-4 rounded-xl font-bold text-lg transition-all duration-200 shadow-lg hover:-translate-y-0.5"
          >
            Get a Free Roof Painting Quote
          </button>
        </div>
      </div>
    </section>
  );
}
