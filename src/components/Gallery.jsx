import React, { useState } from 'react';
import { X, ZoomIn } from 'lucide-react';
import { GALLERY_IMAGES } from '../data/studioData';

export default function Gallery() {
  const [filter, setFilter] = useState('ALL');
  const [lightboxImage, setLightboxImage] = useState(null);

  const categories = ['ALL', 'Couture Cuts', 'Color Architecture', 'Studio Spaces', 'Rituals'];

  const filteredImages = filter === 'ALL'
    ? GALLERY_IMAGES
    : GALLERY_IMAGES.filter(img => img.category === filter);

  return (
    <section id="gallery" className="py-24 px-6 md:px-12 bg-white border-b border-neutral-200">
      <div className="max-w-7xl mx-auto space-y-12">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-neutral-200 pb-8">
          <div>
            <span className="text-xs font-mono text-neutral-500 tracking-widest uppercase block mb-2">
              [ PORTFOLIO ARCHIVE ]
            </span>
            <h2 className="text-4xl md:text-5xl font-syne font-bold text-black tracking-tight uppercase">
              Monochrome Lookbook
            </h2>
          </div>

          {/* Category Filter Tabs */}
          <div className="flex flex-wrap gap-2 text-xs font-mono">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setFilter(cat)}
                className={`interactive px-4 py-2 border transition-all cursor-pointer ${
                  filter === cat
                    ? 'bg-black text-white border-black font-bold'
                    : 'bg-white text-neutral-600 border-neutral-200 hover:border-black hover:text-black'
                }`}
              >
                {cat.toUpperCase()}
              </button>
            ))}
          </div>
        </div>

        {/* Photography Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredImages.map((item) => (
            <div
              key={item.id}
              onClick={() => setLightboxImage(item)}
              className="interactive group relative aspect-[4/5] bg-neutral-100 border border-neutral-200 overflow-hidden cursor-pointer grayscale contrast-125 shadow-md"
            >
              <img
                src={item.image}
                alt={item.title}
                className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700 ease-out"
              />

              {/* Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-between p-6">
                <div className="flex justify-between items-center text-[10px] font-mono text-neutral-300">
                  <span>[ ARCHIVE ITEM ]</span>
                  <ZoomIn className="w-4 h-4 text-white" />
                </div>
                <div>
                  <span className="text-[10px] font-mono text-neutral-300 tracking-widest uppercase block">
                    {item.category}
                  </span>
                  <h3 className="text-xl font-syne text-white uppercase font-bold">
                    {item.title}
                  </h3>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
      {lightboxImage && (
        <div className="fixed inset-0 z-50 bg-black/90 backdrop-blur-xl flex items-center justify-center p-6 md:p-12">
          <button
            onClick={() => setLightboxImage(null)}
            className="absolute top-6 right-6 p-3 text-white hover:text-neutral-400 border border-neutral-700 rounded-full cursor-pointer"
          >
            <X className="w-6 h-6" />
          </button>

          <div className="max-w-4xl w-full space-y-4">
            <div className="relative aspect-[4/5] md:aspect-[16/10] bg-neutral-900 border border-neutral-800 overflow-hidden grayscale contrast-125">
              <img
                src={lightboxImage.image}
                alt={lightboxImage.title}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="flex items-center justify-between text-xs font-mono text-neutral-400 pt-2 border-t border-neutral-800">
              <span className="text-white font-bold uppercase">{lightboxImage.title}</span>
              <span>CATALOG ARCHIVE // {lightboxImage.category.toUpperCase()}</span>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
