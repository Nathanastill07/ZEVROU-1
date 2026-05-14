import { Phone, FileText, Shield, Star, Clock, CheckCircle } from 'lucide-react';

const trustBadges = [
  { icon: Clock, label: '25+ Years Experience' },
  { icon: Shield, label: 'Licensed & Insured' },
  { icon: CheckCircle, label: 'Free On-Site Quote' },
  { icon: Star, label: 'Roof Painting From $3,500' },
];

export default function Hero() {
  const scrollToQuote = () => {
    document.querySelector('#quote')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="home" className="relative min-h-screen flex items-center">
      <div className="absolute inset-0">
        <img
          src="/1b5f2f8c-0a91-4eb2-bccd-a0bc6e559f92.jpg"
          alt="Freshly painted roof on a Gold Coast home"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-slate-900/90 via-slate-900/75 to-slate-900/40" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-16">
        <div className="max-w-2xl">
          <div className="inline-flex items-center gap-2 bg-brand-600/20 border border-brand-400/40 text-brand-200 px-4 py-2 rounded-full text-sm font-medium mb-6">
            <Star size={14} className="fill-current" />
            Gold Coast Roof Painting Specialists — From $3,500
          </div>

          <h1
            className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-tight mb-6"
            style={{ fontFamily: 'Poppins, sans-serif' }}
          >
            Professional Roof Painting for Gold Coast Homes
          </h1>

          <p className="text-lg sm:text-xl text-slate-200 leading-relaxed mb-8">
            We clean, repair and paint roofs across the Gold Coast. Full preparation included — pressure washing, repairs, repointing, priming and a professional paint finish.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 mb-12">
            <button
              onClick={scrollToQuote}
              className="flex items-center justify-center gap-2 bg-brand-600 hover:bg-brand-700 text-white px-8 py-4 rounded-xl font-bold text-lg transition-all duration-200 shadow-lg hover:shadow-brand-600/30 hover:-translate-y-0.5"
            >
              <FileText size={20} />
              Get a Free Roof Painting Quote
            </button>
            <a
              href="tel:0423638119"
              className="flex items-center justify-center gap-2 bg-white/10 hover:bg-white/20 border border-white/30 text-white px-8 py-4 rounded-xl font-bold text-lg transition-all duration-200 backdrop-blur-sm"
            >
              <Phone size={20} />
              Call 0423 638 119
            </a>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {trustBadges.map(({ icon: Icon, label }) => (
              <div
                key={label}
                className="flex flex-col items-center gap-2 bg-white/10 backdrop-blur-sm border border-white/20 rounded-xl px-3 py-3 text-center"
              >
                <Icon size={22} className="text-brand-300 flex-shrink-0" />
                <span className="text-white text-xs font-semibold leading-tight">{label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 animate-bounce hidden md:block">
        <div className="w-6 h-10 border-2 border-white/40 rounded-full flex items-start justify-center p-1.5">
          <div className="w-1.5 h-3 bg-white/60 rounded-full" />
        </div>
      </div>
    </section>
  );
}
