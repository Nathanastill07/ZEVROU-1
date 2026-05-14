import { Star, Quote, ExternalLink } from 'lucide-react';

const GOOGLE_REVIEW_URL = 'https://share.google/mx4jZsyos5CCttGkv';

const reviews = [
  {
    name: 'Simon Coleman',
    suburb: 'Gold Coast',
    rating: 5,
    text: "What can we say other than if we could give more stars we would. Out of all the countless trades we have used, Bryce came quoted, advised what was needed and included, and came and did it over two days. Exactly as he described and the result is just absolutely brilliant finish. We would 100% recommend Pro Master for any roof restoration services you need. Fantastic work.",
    service: 'Full Roof Restoration',
    date: 'Verified Google Review',
  },
  {
    name: 'Noreen Howland',
    suburb: 'Gold Coast',
    rating: 5,
    text: "We are very happy with the work that Pro Master Roof Restoration did on restoring our 30 plus year old tiled roof. The colour had faded badly and in places had completely worn off. Bryce was very professional and experienced and explained what the job entailed. We have full confidence in his work and are thrilled with the results. We would have no hesitation in recommending Pro Master Roof Restoration.",
    service: 'Tile Roof Restoration',
    date: 'Verified Google Review',
  },
  {
    name: 'Rhianna Jones',
    suburb: 'Gold Coast',
    rating: 5,
    text: "Something we didn't love about the house when we purchased was the roof and garage colour. Bryce was professional, affordable and it only took 2 days including installing two whirlybirds to keep it cooler. We are extremely happy with the result from Bryce and would recommend him to anyone. Thank you very much Bryce!",
    service: 'Roof Painting',
    date: 'Verified Google Review',
  },
  {
    name: 'Tan Vo',
    suburb: 'Gold Coast',
    rating: 5,
    text: "Very professional and friendly. Definitely recommend. Absolutely love our new painted roof. Thanks Bryce!",
    service: 'Roof Painting',
    date: 'Verified Google Review',
  },
  {
    name: 'Jason M.',
    suburb: 'Varsity Lakes',
    rating: 5,
    text: "Absolutely fantastic job. Our roof looks brand new again. The team was professional, on time and left the place spotless. Highly recommend Pro Master to anyone on the Gold Coast.",
    service: 'Full Roof Restoration',
    date: 'Verified Google Review',
  },
  {
    name: 'Mark P.',
    suburb: 'Mudgeeraba',
    rating: 5,
    text: "Used Pro Master for a full restoration including repointing and painting. The process was smooth and the result exceeded our expectations. Real attention to detail.",
    service: 'Roof Restoration & Repointing',
    date: 'Verified Google Review',
  },
];

function Stars({ count }: { count: number }) {
  return (
    <div className="flex gap-0.5">
      {Array.from({ length: count }).map((_, i) => (
        <Star key={i} size={16} className="fill-amber-400 text-amber-400" />
      ))}
    </div>
  );
}

function GoogleIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
      <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
      <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z" fill="#FBBC05"/>
      <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
    </svg>
  );
}

export default function Reviews() {
  return (
    <section id="reviews" className="py-20 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <span className="inline-block text-brand-700 font-semibold text-sm uppercase tracking-wider mb-3">
            Customer Reviews
          </span>
          <h2
            className="text-3xl sm:text-4xl font-bold text-slate-900 mb-4"
            style={{ fontFamily: 'Poppins, sans-serif' }}
          >
            What Our Customers Say
          </h2>

          <div className="inline-flex items-center gap-4 bg-white rounded-2xl px-8 py-4 shadow-sm border border-slate-100 mt-4">
            <div className="text-center">
              <div className="text-4xl font-bold text-slate-900" style={{ fontFamily: 'Poppins, sans-serif' }}>4.7</div>
              <Stars count={5} />
              <div className="text-xs text-slate-500 mt-1">Google rating</div>
            </div>
            <div className="w-px h-12 bg-slate-200" />
            <div className="text-center">
              <div className="text-4xl font-bold text-slate-900" style={{ fontFamily: 'Poppins, sans-serif' }}>58+</div>
              <div className="text-xs text-slate-500 mt-1">Google reviews</div>
            </div>
            <div className="w-px h-12 bg-slate-200" />
            <div className="text-center">
              <div className="text-4xl font-bold text-slate-900" style={{ fontFamily: 'Poppins, sans-serif' }}>25+</div>
              <div className="text-xs text-slate-500 mt-1">Years serving Gold Coast</div>
            </div>
          </div>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {reviews.map(({ name, suburb, rating, text, service, date }) => (
            <div
              key={name}
              className="bg-white rounded-2xl p-6 border border-slate-100 hover:shadow-lg transition-shadow duration-300 flex flex-col"
            >
              <div className="flex items-start justify-between mb-4">
                <div>
                  <div className="font-bold text-slate-900">{name}</div>
                  <div className="text-slate-500 text-sm">{suburb}</div>
                </div>
                <Quote size={24} className="text-brand-100 flex-shrink-0" />
              </div>

              <Stars count={rating} />

              <p className="text-slate-600 text-sm leading-relaxed mt-3 flex-1">
                "{text}"
              </p>

              <div className="mt-4 pt-4 border-t border-slate-50 flex items-center justify-between">
                <span className="text-xs font-medium text-brand-700 bg-brand-50 px-2.5 py-1 rounded-full">
                  {service}
                </span>
                <div className="flex items-center gap-1.5">
                  <GoogleIcon />
                  <span className="text-xs text-slate-400">{date}</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
          <div className="p-8 flex flex-col sm:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-5">
              <div className="w-14 h-14 rounded-2xl bg-slate-50 border border-slate-100 flex items-center justify-center flex-shrink-0">
                <GoogleIcon />
              </div>
              <div>
                <div className="font-bold text-slate-900 text-lg" style={{ fontFamily: 'Poppins, sans-serif' }}>
                  Reviewed on Google
                </div>
                <div className="flex items-center gap-2 mt-1">
                  <Stars count={5} />
                  <span className="text-slate-600 text-sm">4.7 stars — 58+ verified reviews</span>
                </div>
                <p className="text-slate-500 text-sm mt-1">
                  Happy with our work? We'd love to hear from you. Your review helps other Gold Coast homeowners find us.
                </p>
              </div>
            </div>
            <a
              href={GOOGLE_REVIEW_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-shrink-0 inline-flex items-center gap-2 bg-slate-900 hover:bg-slate-800 text-white px-6 py-3.5 rounded-xl font-bold text-sm transition-all duration-200 shadow-md hover:-translate-y-0.5 whitespace-nowrap"
            >
              <GoogleIcon />
              Leave Us a Google Review
              <ExternalLink size={15} />
            </a>
          </div>
        </div>

        <div className="text-center mt-10">
          <p className="text-slate-600 mb-6 text-lg">
            Join over 58 happy Gold Coast homeowners with a freshly painted roof.
          </p>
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
