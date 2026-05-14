import { Phone, FileText, MapPin } from 'lucide-react';

export default function FinalCTA() {
  return (
    <section className="py-20 bg-slate-900">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <span className="inline-block bg-brand-600/20 border border-brand-500/30 text-brand-300 text-sm font-semibold px-4 py-1.5 rounded-full mb-6">
          Roof Painting From $3,500
        </span>

        <h2
          className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-4"
          style={{ fontFamily: 'Poppins, sans-serif' }}
        >
          Get a Free Roof Painting Quote Today
        </h2>

        <p className="text-slate-300 text-xl leading-relaxed mb-10 max-w-2xl mx-auto">
          We'll come out, inspect your roof and give you a clear written price. No pushy sales, no obligation — just honest advice from a local Gold Coast business.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center mb-10">
          <a
            href="tel:0423638119"
            className="flex items-center justify-center gap-2 bg-white text-slate-900 hover:bg-slate-100 px-8 py-4 rounded-xl font-bold text-lg transition-all duration-200 shadow-lg hover:-translate-y-0.5"
          >
            <Phone size={20} />
            Call 0423 638 119
          </a>
          <button
            onClick={() => document.querySelector('#quote')?.scrollIntoView({ behavior: 'smooth' })}
            className="flex items-center justify-center gap-2 bg-brand-600 hover:bg-brand-700 text-white px-8 py-4 rounded-xl font-bold text-lg transition-all duration-200 hover:-translate-y-0.5"
          >
            <FileText size={20} />
            Get a Free Roof Painting Quote
          </button>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-6 text-slate-400 text-sm">
          <div className="flex items-center gap-2">
            <MapPin size={16} />
            Varsity Lakes, Gold Coast QLD
          </div>
          <div className="hidden sm:block w-1 h-1 bg-slate-700 rounded-full" />
          <div>Lic. BLD 33984</div>
          <div className="hidden sm:block w-1 h-1 bg-slate-700 rounded-full" />
          <div>ABN 28 044 617 396</div>
          <div className="hidden sm:block w-1 h-1 bg-slate-700 rounded-full" />
          <div>25+ Years on the Gold Coast</div>
        </div>
      </div>
    </section>
  );
}
