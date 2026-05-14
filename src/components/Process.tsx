import { Search, Wrench, Droplets, Hammer, FlaskConical, Shield, Paintbrush } from 'lucide-react';

const steps = [
  {
    icon: Search,
    number: '01',
    title: 'Roof Inspection & Assessment',
    description: 'We inspect your roof thoroughly — checking for broken tiles, damaged sections, worn ridge caps and any areas that need attention before we start.',
  },
  {
    icon: Wrench,
    number: '02',
    title: 'Tile Replacement & Repairs',
    description: 'Any broken or cracked tiles are replaced and damaged sections are repaired. We fix everything that needs fixing so the finished job is solid and watertight.',
  },
  {
    icon: Droplets,
    number: '03',
    title: 'Pressure Washing',
    description: 'The entire roof is high-pressure washed to remove dirt, mould, lichen, moss and years of built-up grime. A clean surface is essential for the coating to bond properly.',
  },
  {
    icon: Hammer,
    number: '04',
    title: 'Repointing & Rebedding Ridge Caps',
    description: 'Ridge caps are re-bedded and re-pointed with flexible compound where needed. This stops water getting in at the ridgeline — one of the most common causes of roof leaks.',
  },
  {
    icon: FlaskConical,
    number: '05',
    title: 'Treatment & Preparation Products',
    description: 'Any mould, algae or surface contamination is treated with preparation products before coating. This ensures nothing is left behind that could affect adhesion or longevity.',
  },
  {
    icon: Shield,
    number: '06',
    title: 'Priming & Sealing',
    description: 'A quality primer and sealer is applied to lock in the surface and give the final coating the best possible base to bond to. No shortcuts here.',
  },
  {
    icon: Paintbrush,
    number: '07',
    title: 'Final Membrane Coating',
    description: "The finishing coat — a high-quality roof membrane or paint — is applied for a clean, even, professional finish. We don't leave until you're happy with the result.",
  },
];

export default function Process() {
  return (
    <section id="process" className="py-20 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <span className="inline-block text-brand-700 font-semibold text-sm uppercase tracking-wider mb-3">
            How It Works
          </span>
          <h2
            className="text-3xl sm:text-4xl font-bold text-slate-900 mb-4"
            style={{ fontFamily: 'Poppins, sans-serif' }}
          >
            What's Included in Every Roof Painting Job
          </h2>
          <p className="text-slate-600 text-lg max-w-2xl mx-auto">
            We don't just paint over a dirty roof and hope for the best. Every job follows this 7-step process so the coating sticks, lasts, and looks great for years to come.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {steps.slice(0, 4).map(({ icon: Icon, number, title, description }) => (
            <div key={number} className="group bg-white rounded-2xl p-6 border border-slate-100 hover:shadow-lg hover:border-brand-100 transition-all duration-300">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 bg-slate-900 group-hover:bg-brand-600 rounded-xl flex items-center justify-center flex-shrink-0 transition-colors duration-300">
                  <Icon size={20} className="text-white" />
                </div>
                <span className="text-brand-600 font-bold text-xs font-mono">{number}</span>
              </div>
              <h3 className="font-bold text-slate-900 mb-2 text-sm leading-snug" style={{ fontFamily: 'Poppins, sans-serif' }}>
                {title}
              </h3>
              <p className="text-slate-500 text-xs leading-relaxed">{description}</p>
            </div>
          ))}
        </div>

        <div className="grid sm:grid-cols-3 gap-6 mt-6">
          {steps.slice(4).map(({ icon: Icon, number, title, description }) => (
            <div key={number} className="group bg-white rounded-2xl p-6 border border-slate-100 hover:shadow-lg hover:border-brand-100 transition-all duration-300">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 bg-slate-900 group-hover:bg-brand-600 rounded-xl flex items-center justify-center flex-shrink-0 transition-colors duration-300">
                  <Icon size={20} className="text-white" />
                </div>
                <span className="text-brand-600 font-bold text-xs font-mono">{number}</span>
              </div>
              <h3 className="font-bold text-slate-900 mb-2 text-sm leading-snug" style={{ fontFamily: 'Poppins, sans-serif' }}>
                {title}
              </h3>
              <p className="text-slate-500 text-xs leading-relaxed">{description}</p>
            </div>
          ))}
        </div>

        <div className="mt-12 text-center">
          <button
            onClick={() => document.querySelector('#quote')?.scrollIntoView({ behavior: 'smooth' })}
            className="inline-flex items-center gap-2 bg-brand-600 hover:bg-brand-700 text-white px-8 py-4 rounded-xl font-bold text-lg transition-all duration-200 shadow-lg hover:-translate-y-0.5"
          >
            Get a Free Roof Painting Quote
          </button>
        </div>
      </div>
    </section>
  );
}
