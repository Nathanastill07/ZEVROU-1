import { MapPin, Clock, MessageSquare, Sparkles, Heart, Award, Gift } from 'lucide-react';

const reasons = [
  {
    icon: MapPin,
    title: 'Local Gold Coast Team',
    description: 'Based in Varsity Lakes, we know the Gold Coast climate, council requirements and local conditions that affect your roof.',
  },
  {
    icon: Clock,
    title: 'Over 25 Years Experience',
    description: 'Since the late 1990s we\'ve been restoring roofs across the Gold Coast. We\'ve seen it all and know how to do it right.',
  },
  {
    icon: MessageSquare,
    title: 'Honest, Clear Communication',
    description: "No jargon, no runaround. We give you straight, honest advice about what your roof needs — and what it doesn't.",
  },
  {
    icon: Sparkles,
    title: 'Quality Coatings & Materials',
    description: 'We only use premium-grade coatings and materials that are proven to withstand Queensland\'s tough weather conditions.',
  },
  {
    icon: Heart,
    title: 'Friendly Family Business',
    description: 'We\'re not a large franchise. We\'re a small, hands-on family business that cares about every job we do.',
  },
  {
    icon: Award,
    title: 'Professional Workmanship',
    description: 'Clean sites, careful prep and attention to detail. We take pride in our work and it shows in every finished roof.',
  },
  {
    icon: Gift,
    title: 'Free Quotes & Inspections',
    description: "No obligation, no cost. We'll come out, assess your roof and give you a written quote. Simple as that.",
  },
];

export default function WhyChooseUs() {
  return (
    <section className="py-20 bg-slate-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left: Image */}
          <div className="relative">
            <div className="relative rounded-2xl overflow-hidden shadow-2xl">
              <img
                src="/15064c7f-f273-4f24-b64d-c9381f8f698e.jpg"
                alt="Professional roof restoration team at work"
                className="w-full h-[500px] object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 to-transparent" />
            </div>
            <div className="absolute -bottom-6 -right-6 bg-brand-600 text-white rounded-2xl p-6 shadow-xl">
              <div className="text-4xl font-bold" style={{ fontFamily: 'Poppins, sans-serif' }}>25+</div>
              <div className="text-brand-100 text-sm font-medium">Years Restoring<br />Gold Coast Roofs</div>
            </div>
          </div>

          {/* Right: Content */}
          <div>
            <span className="inline-block text-brand-400 font-semibold text-sm uppercase tracking-wider mb-3">
              Why Pro Master?
            </span>
            <h2
              className="text-3xl sm:text-4xl font-bold text-white mb-6"
              style={{ fontFamily: 'Poppins, sans-serif' }}
            >
              Gold Coast Roof Painters You Can Rely On
            </h2>
            <p className="text-slate-400 text-lg leading-relaxed mb-8">
              We're a small, family-owned business focused on one trade: painting roofs. Every job is handled by our own experienced team — no subcontracting, no shortcuts, no surprises.
            </p>

            <div className="grid sm:grid-cols-2 gap-4">
              {reasons.map(({ icon: Icon, title, description }) => (
                <div key={title} className="flex gap-4">
                  <div className="w-10 h-10 bg-brand-900/50 border border-brand-800/50 rounded-lg flex items-center justify-center flex-shrink-0 mt-0.5">
                    <Icon size={18} className="text-brand-400" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-white text-sm mb-1">{title}</h3>
                    <p className="text-slate-400 text-xs leading-relaxed">{description}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-8 flex flex-col sm:flex-row gap-4">
              <button
                onClick={() => document.querySelector('#quote')?.scrollIntoView({ behavior: 'smooth' })}
                className="flex-1 bg-brand-600 hover:bg-brand-700 text-white px-6 py-3.5 rounded-xl font-bold transition-all duration-200 hover:-translate-y-0.5"
              >
                Get a Free Quote
              </button>
              <a
                href="tel:0423638119"
                className="flex-1 border border-slate-600 hover:border-slate-400 text-white px-6 py-3.5 rounded-xl font-bold transition-all duration-200 text-center hover:-translate-y-0.5"
              >
                Call 0423 638 119
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
