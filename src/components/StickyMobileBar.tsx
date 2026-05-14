import { Phone, FileText } from 'lucide-react';

export default function StickyMobileBar() {
  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 lg:hidden bg-white border-t border-slate-200 shadow-2xl">
      <div className="grid grid-cols-2">
        <a
          href="tel:0423638119"
          className="flex items-center justify-center gap-2 bg-slate-900 text-white py-4 font-bold text-sm active:bg-slate-800 transition-colors"
        >
          <Phone size={18} />
          Call Now
        </a>
        <button
          onClick={() => document.querySelector('#quote')?.scrollIntoView({ behavior: 'smooth' })}
          className="flex items-center justify-center gap-2 bg-brand-600 text-white py-4 font-bold text-sm active:bg-brand-700 transition-colors"
        >
          <FileText size={18} />
          Free Quote
        </button>
      </div>
    </div>
  );
}
