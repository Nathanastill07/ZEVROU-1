import { useState } from 'react';
import { X, ChevronLeft, ChevronRight, Image } from 'lucide-react';

const galleryImages = [
  { src: '/15064c7f-f273-4f24-b64d-c9381f8f698e.jpg', alt: 'Completed roof restoration — Gold Coast', tag: 'Tile Roof Restoration' },
  { src: '/1b5f2f8c-0a91-4eb2-bccd-a0bc6e559f92.jpg', alt: 'Professional roof painting — Gold Coast', tag: 'Roof Painting' },
  { src: '/4bdc77b1-7b16-4e6b-bf37-2cf2b4a19c35.jpg', alt: 'Roof restoration — Gold Coast home', tag: 'Full Restoration' },
  { src: '/3_(1).jpg', alt: 'Roof restoration results — Gold Coast', tag: 'Tile Roof Restoration' },
];

export default function Gallery() {
  const [lightbox, setLightbox] = useState<number | null>(null);

  const closeLightbox = () => setLightbox(null);
  const prevImage = () => setLightbox((i) => (i !== null ? (i - 1 + galleryImages.length) % galleryImages.length : null));
  const nextImage = () => setLightbox((i) => (i !== null ? (i + 1) % galleryImages.length : null));

  return (
    <section id="gallery" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10">
          <span className="inline-block text-blue-700 font-semibold text-sm uppercase tracking-wider mb-3">
            Our Work
          </span>
          <h2
            className="text-3xl sm:text-4xl font-bold text-slate-900 mb-4"
            style={{ fontFamily: 'Poppins, sans-serif' }}
          >
            Roof Restoration Gallery
          </h2>
          <p className="text-slate-600 text-lg max-w-xl mx-auto">
            Real roof painting results from Gold Coast homes. See the quality of our work for yourself.
          </p>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {galleryImages.map((img, idx) => (
            <button
              key={idx}
              onClick={() => setLightbox(idx)}
              className="relative group rounded-xl overflow-hidden aspect-square shadow-md hover:shadow-xl transition-all duration-300"
            >
              <img
                src={img.src}
                alt={img.alt}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-slate-900/0 group-hover:bg-slate-900/40 transition-all duration-300 flex flex-col items-center justify-center gap-2">
                <Image size={28} className="text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <span className="text-white text-xs font-semibold opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-brand-600/70 px-2.5 py-1 rounded-full">
                  {img.tag}
                </span>
              </div>
            </button>
          ))}
        </div>

        {/* Lightbox */}
        {lightbox !== null && (
          <div
            className="fixed inset-0 z-50 bg-black/92 flex items-center justify-center p-4"
            onClick={closeLightbox}
          >
            <button
              className="absolute top-4 right-4 text-white hover:text-slate-300 transition-colors z-10"
              onClick={closeLightbox}
            >
              <X size={32} />
            </button>
            <button
              className="absolute left-4 top-1/2 -translate-y-1/2 text-white hover:text-slate-300 transition-colors z-10 bg-black/30 rounded-full p-2"
              onClick={(e) => { e.stopPropagation(); prevImage(); }}
            >
              <ChevronLeft size={36} />
            </button>
            <img
              src={galleryImages[lightbox].src}
              alt={galleryImages[lightbox].alt}
              className="max-w-full max-h-[85vh] rounded-xl object-contain"
              onClick={(e) => e.stopPropagation()}
            />
            <button
              className="absolute right-4 top-1/2 -translate-y-1/2 text-white hover:text-slate-300 transition-colors z-10 bg-black/30 rounded-full p-2"
              onClick={(e) => { e.stopPropagation(); nextImage(); }}
            >
              <ChevronRight size={36} />
            </button>
            <div className="absolute bottom-6 left-1/2 -translate-x-1/2 text-center">
              <span className="text-white text-sm bg-black/50 px-4 py-2 rounded-full">
                {galleryImages[lightbox].alt}
              </span>
              <div className="text-slate-400 text-xs mt-2">
                {lightbox + 1} / {galleryImages.length}
              </div>
            </div>
          </div>
        )}

        <div className="text-center mt-10">
          <p className="text-slate-500 text-sm mb-4">
            Want to see your roof transformed? Get a free quote today.
          </p>
          <button
            onClick={() => document.querySelector('#quote')?.scrollIntoView({ behavior: 'smooth' })}
            className="inline-flex items-center gap-2 bg-brand-600 hover:bg-brand-700 text-white px-8 py-4 rounded-xl font-bold text-lg transition-all duration-200 shadow-lg hover:-translate-y-0.5"
          >
            Get a Free Quote
          </button>
        </div>
      </div>
    </section>
  );
}
