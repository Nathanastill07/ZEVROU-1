import { Phone, Mail, MapPin, Clock } from 'lucide-react';

export default function Contact() {
  return (
    <section id="contact" className="py-20 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <span className="inline-block text-brand-700 font-semibold text-sm uppercase tracking-wider mb-3">
            Get In Touch
          </span>
          <h2
            className="text-3xl sm:text-4xl font-bold text-slate-900 mb-4"
            style={{ fontFamily: 'Poppins, sans-serif' }}
          >
            Contact Pro Master Roof Restorations
          </h2>
          <p className="text-slate-600 text-lg max-w-xl mx-auto">
            We're a Gold Coast local business. Give us a call or send a message and we'll get back to you promptly.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          <div className="space-y-4">
            <a
              href="tel:0423638119"
              className="flex items-start gap-4 bg-white p-6 rounded-2xl border border-slate-100 hover:shadow-md hover:border-brand-100 transition-all group"
            >
              <div className="w-12 h-12 bg-brand-50 group-hover:bg-brand-100 rounded-xl flex items-center justify-center flex-shrink-0 transition-colors">
                <Phone size={22} className="text-brand-700" />
              </div>
              <div>
                <div className="font-semibold text-slate-900 mb-0.5">Phone</div>
                <div className="text-brand-700 font-bold text-lg">0423 638 119</div>
                <div className="text-slate-500 text-sm">Click to call now</div>
              </div>
            </a>

            <a
              href="mailto:Info@promasterau.com"
              className="flex items-start gap-4 bg-white p-6 rounded-2xl border border-slate-100 hover:shadow-md hover:border-brand-100 transition-all group"
            >
              <div className="w-12 h-12 bg-brand-50 group-hover:bg-brand-100 rounded-xl flex items-center justify-center flex-shrink-0 transition-colors">
                <Mail size={22} className="text-brand-700" />
              </div>
              <div>
                <div className="font-semibold text-slate-900 mb-0.5">Email</div>
                <div className="text-brand-700 font-medium break-all">Info@promasterau.com</div>
                <div className="text-slate-500 text-sm">We reply within 24 hours</div>
              </div>
            </a>

            <div className="flex items-start gap-4 bg-white p-6 rounded-2xl border border-slate-100">
              <div className="w-12 h-12 bg-brand-50 rounded-xl flex items-center justify-center flex-shrink-0">
                <MapPin size={22} className="text-brand-700" />
              </div>
              <div>
                <div className="font-semibold text-slate-900 mb-0.5">Address</div>
                <div className="text-slate-700">2/194 Varsity Parade</div>
                <div className="text-slate-700">Varsity Lakes QLD 4227</div>
              </div>
            </div>

            <div className="flex items-start gap-4 bg-white p-6 rounded-2xl border border-slate-100">
              <div className="w-12 h-12 bg-brand-50 rounded-xl flex items-center justify-center flex-shrink-0">
                <Clock size={22} className="text-brand-700" />
              </div>
              <div>
                <div className="font-semibold text-slate-900 mb-0.5">Business Hours</div>
                <div className="text-slate-700 text-sm">Mon–Fri: 7am – 5:30pm</div>
                <div className="text-slate-700 text-sm">Saturday: 7am – 1pm</div>
                <div className="text-slate-500 text-sm">Sunday: By appointment</div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-2">
            <div className="bg-white rounded-2xl border border-slate-100 overflow-hidden shadow-sm h-full min-h-[400px]">
              <iframe
                title="Pro Master Roof Restorations location"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3521.5453489090024!2d153.40626!3d-28.080534!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x6b910769d87695e7%3A0x9fafb26c!2sVarsity%20Parade%2C%20Varsity%20Lakes%20QLD%204227!5e0!3m2!1sen!2sau!4v1620000000000!5m2!1sen!2sau"
                width="100%"
                height="100%"
                style={{ border: 0, minHeight: '400px' }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
