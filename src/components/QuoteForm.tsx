import { useState } from 'react';
import { Send, CheckCircle, Upload } from 'lucide-react';

const services = [
  'Roof Painting (Tiles)',
  'Roof Painting (Colorbond / Metal)',
  'Full Roof Restoration & Painting',
  'Roof Repairs Only',
  'Not Sure — I Need a Quote',
];

interface FormData {
  name: string;
  phone: string;
  email: string;
  suburb: string;
  service: string;
  message: string;
  photo: File | null;
}

export default function QuoteForm() {
  const [form, setForm] = useState<FormData>({
    name: '',
    phone: '',
    email: '',
    suburb: '',
    service: '',
    message: '',
    photo: null,
  });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [fileName, setFileName] = useState('');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setForm((prev) => ({ ...prev, photo: file }));
      setFileName(file.name);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    await new Promise((res) => setTimeout(res, 1200));
    setLoading(false);
    setSubmitted(true);
  };

  return (
    <section id="quote" className="py-20 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <span className="inline-block text-brand-700 font-semibold text-sm uppercase tracking-wider mb-3">
              Free No-Obligation Quote
            </span>
            <h2
              className="text-3xl sm:text-4xl font-bold text-slate-900 mb-4"
              style={{ fontFamily: 'Poppins, sans-serif' }}
            >
              Get a Free Roof Painting Quote
            </h2>
            <p className="text-slate-600 text-lg leading-relaxed mb-8">
              Fill in your details and we'll come out to inspect your roof and give you a clear written price. No obligation, no hidden costs.
            </p>

            <div className="space-y-4">
              {[
                'Free on-site roof inspection',
                'Written quote — no hidden costs',
                'All prep work included in the price',
                'Fast response, usually within 24 hours',
              ].map((point) => (
                <div key={point} className="flex items-start gap-3">
                  <CheckCircle size={20} className="text-brand-600 flex-shrink-0 mt-0.5" />
                  <span className="text-slate-700 font-medium">{point}</span>
                </div>
              ))}
            </div>

            <div className="mt-8 p-5 bg-slate-900 rounded-2xl text-white">
              <div className="text-2xl font-bold mb-1" style={{ fontFamily: 'Poppins, sans-serif' }}>
                Roof Painting From $3,500
              </div>
              <div className="text-slate-300 text-sm">
                Includes all prep — repairs, washing, repointing, priming & coating
              </div>
            </div>
          </div>

          <div className="bg-white rounded-2xl shadow-xl p-8">
            {submitted ? (
              <div className="text-center py-8">
                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <CheckCircle size={32} className="text-green-600" />
                </div>
                <h3 className="text-2xl font-bold text-slate-900 mb-3" style={{ fontFamily: 'Poppins, sans-serif' }}>
                  Quote Request Sent!
                </h3>
                <p className="text-slate-600 leading-relaxed">
                  Thanks! We'll be in touch within 24 hours to discuss your roof. If it's urgent, call us directly on{' '}
                  <a href="tel:0423638119" className="text-brand-600 font-semibold">
                    0423 638 119
                  </a>
                  .
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-sm font-semibold text-slate-700 mb-1.5">Full Name *</label>
                    <input
                      type="text"
                      name="name"
                      required
                      value={form.name}
                      onChange={handleChange}
                      placeholder="Your name"
                      className="w-full border border-slate-200 rounded-lg px-4 py-3 text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-transparent transition"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-slate-700 mb-1.5">Phone *</label>
                    <input
                      type="tel"
                      name="phone"
                      required
                      value={form.phone}
                      onChange={handleChange}
                      placeholder="Your phone number"
                      className="w-full border border-slate-200 rounded-lg px-4 py-3 text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-transparent transition"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-1.5">Email</label>
                  <input
                    type="email"
                    name="email"
                    value={form.email}
                    onChange={handleChange}
                    placeholder="your@email.com"
                    className="w-full border border-slate-200 rounded-lg px-4 py-3 text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-transparent transition"
                  />
                </div>

                <div className="grid sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-sm font-semibold text-slate-700 mb-1.5">Suburb *</label>
                    <input
                      type="text"
                      name="suburb"
                      required
                      value={form.suburb}
                      onChange={handleChange}
                      placeholder="e.g. Varsity Lakes"
                      className="w-full border border-slate-200 rounded-lg px-4 py-3 text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-transparent transition"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-slate-700 mb-1.5">Service Required *</label>
                    <select
                      name="service"
                      required
                      value={form.service}
                      onChange={handleChange}
                      className="w-full border border-slate-200 rounded-lg px-4 py-3 text-slate-800 focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-transparent transition bg-white"
                    >
                      <option value="">Select a service</option>
                      {services.map((s) => (
                        <option key={s} value={s}>{s}</option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-1.5">Roof Details / Message</label>
                  <textarea
                    name="message"
                    value={form.message}
                    onChange={handleChange}
                    rows={3}
                    placeholder="Roof type, approximate age, any issues you've noticed..."
                    className="w-full border border-slate-200 rounded-lg px-4 py-3 text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-transparent transition resize-none"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-1.5">Upload a Photo (optional)</label>
                  <label className="flex items-center gap-3 border-2 border-dashed border-slate-200 hover:border-brand-400 rounded-lg px-4 py-3 cursor-pointer transition-colors group">
                    <Upload size={18} className="text-slate-400 group-hover:text-brand-500 transition-colors" />
                    <span className="text-slate-500 text-sm group-hover:text-brand-600 transition-colors">
                      {fileName || 'Click to upload a photo of your roof'}
                    </span>
                    <input type="file" accept="image/*" onChange={handleFile} className="hidden" />
                  </label>
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full bg-brand-600 hover:bg-brand-700 disabled:bg-brand-600/70 text-white py-4 rounded-xl font-bold text-lg flex items-center justify-center gap-2 transition-all duration-200 shadow-lg hover:shadow-brand-600/30 hover:-translate-y-0.5"
                >
                  {loading ? (
                    <>
                      <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                      Sending...
                    </>
                  ) : (
                    <>
                      <Send size={20} />
                      Get My Free Roof Painting Quote
                    </>
                  )}
                </button>

                <p className="text-xs text-slate-400 text-center">
                  We respect your privacy. No spam, ever.
                </p>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
