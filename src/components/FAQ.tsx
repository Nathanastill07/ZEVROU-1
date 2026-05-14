import { useState } from 'react';
import { ChevronDown } from 'lucide-react';

const faqs = [
  {
    q: 'How much does roof painting cost?',
    a: 'Our roof painting starts from $3,500 for a standard residential roof. The final price depends on the size and condition of your roof. That price includes all preparation work — inspection, repairs, pressure washing, repointing, priming and sealing — not just the paint itself. We give you a detailed written quote after inspecting your roof, with no hidden costs.',
  },
  {
    q: 'What is included in the price?',
    a: 'Everything. We inspect your roof, replace broken tiles, pressure wash the entire surface, repoint and re-bed ridge caps where needed, apply treatment and preparation products, prime and seal the roof, then apply the final membrane coating. The prep is what makes the paint last — we never skip it.',
  },
  {
    q: 'What is the difference between roof painting and roof restoration?',
    a: "There's no difference in what we do — restoration is just the name for the full process that leads up to the final paint coat. When we say we restore your roof, we mean we repair and prepare it properly before painting. The goal is always the same: a clean, well-prepared surface with a quality paint finish on top.",
  },
  {
    q: 'Do you offer free quotes?',
    a: "Yes — completely free and no obligation. We come out to your property, inspect the roof, and give you a clear written quote. There's no pressure and no cost to you.",
  },
  {
    q: 'What areas do you service?',
    a: "We're based in Varsity Lakes and cover the entire Gold Coast — Burleigh Heads, Robina, Mudgeeraba, Coolangatta, Palm Beach, Broadbeach, Southport, Coomera, Hope Island and all surrounding areas.",
  },
  {
    q: 'How long does a roof painting job take?',
    a: 'Most residential jobs take 2 to 3 days, depending on the size and condition of the roof and the weather. We give you a clear timeframe in your quote.',
  },
  {
    q: 'What types of roofs do you paint?',
    a: 'We paint all common residential roof types — terracotta tiles, concrete tiles, Colorbond steel, corrugated iron and similar. Not sure if yours qualifies? Just give us a call.',
  },
  {
    q: 'How long will the paint last?',
    a: 'With proper preparation and quality coatings, you can expect 10–15 years from a professionally painted roof. Cutting corners on prep is the main reason cheaper jobs fail early — which is why we never do it.',
  },
  {
    q: 'Are you licensed and insured?',
    a: "Yes. Pro Master holds a current Queensland Builder's Licence (BLD 33984) and is fully insured. We're a legitimate trade business that has been operating on the Gold Coast for over 25 years.",
  },
];

export default function FAQ() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="faq" className="py-20 bg-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <span className="inline-block text-brand-700 font-semibold text-sm uppercase tracking-wider mb-3">
            FAQs
          </span>
          <h2
            className="text-3xl sm:text-4xl font-bold text-slate-900 mb-4"
            style={{ fontFamily: 'Poppins, sans-serif' }}
          >
            Common Questions About Roof Painting
          </h2>
          <p className="text-slate-600 text-lg">
            Still have questions?{' '}
            <a href="tel:0423638119" className="text-brand-600 font-semibold hover:underline">
              Call us on 0423 638 119
            </a>{' '}
            — we're happy to chat.
          </p>
        </div>

        <div className="space-y-3">
          {faqs.map(({ q, a }, idx) => (
            <div key={idx} className="border border-slate-200 rounded-xl overflow-hidden">
              <button
                onClick={() => setOpen(open === idx ? null : idx)}
                className="w-full flex items-center justify-between px-6 py-5 text-left hover:bg-slate-50 transition-colors"
              >
                <span className="font-semibold text-slate-900 pr-4">{q}</span>
                <ChevronDown
                  size={20}
                  className={`text-slate-400 flex-shrink-0 transition-transform duration-300 ${
                    open === idx ? 'rotate-180 text-brand-600' : ''
                  }`}
                />
              </button>
              {open === idx && (
                <div className="px-6 pb-5">
                  <p className="text-slate-600 leading-relaxed">{a}</p>
                </div>
              )}
            </div>
          ))}
        </div>

        <div className="mt-12 text-center p-8 bg-brand-50 rounded-2xl border border-brand-100">
          <h3 className="font-bold text-slate-900 text-xl mb-2" style={{ fontFamily: 'Poppins, sans-serif' }}>
            Ready to Get a Quote?
          </h3>
          <p className="text-slate-600 mb-6">
            Call us or fill in the form — we'll come out, inspect your roof and give you a clear price. No pressure, no obligation.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <a
              href="tel:0423638119"
              className="bg-slate-900 hover:bg-slate-800 text-white px-6 py-3 rounded-xl font-semibold transition-colors"
            >
              Call 0423 638 119
            </a>
            <button
              onClick={() => document.querySelector('#quote')?.scrollIntoView({ behavior: 'smooth' })}
              className="border border-slate-900 text-slate-900 hover:bg-slate-900 hover:text-white px-6 py-3 rounded-xl font-semibold transition-colors"
            >
              Get a Free Quote Online
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
