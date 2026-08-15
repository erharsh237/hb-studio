import React from 'react';
import { Star, Shield, Sparkles, MapPin, ArrowDownRight } from 'lucide-react';
import { STUDIO_INFO } from '../data/studioData';

export default function Hero({ onOpenBooking }) {
  return (
    <section className="relative min-h-[85vh] pt-32 pb-16 px-6 md:px-12 bg-white flex flex-col justify-between border-b border-neutral-200 overflow-hidden">
      {/* Background Subtle Luxury Vignette */}
      <div className="absolute inset-0 z-0 opacity-10 grayscale contrast-125 pointer-events-none">
        <img
          src="https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&q=80&w=1800"
          alt="HBSTUDIO Background"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-white via-white/80 to-white/30" />
      </div>

      <div className="max-w-6xl mx-auto w-full relative z-10 my-auto text-center space-y-8 px-4">
        {/* Top Location Badge */}
        <div className="flex flex-wrap items-center justify-center gap-3">
          <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 bg-neutral-100 border border-neutral-300 rounded-full text-xs font-semibold text-black">
            <MapPin className="w-3.5 h-3.5 text-black" />
            <span>SULTAN COMPLEX, 2ND FLOOR, NH1A (NEAR CARAIPPA PARK), BARAMULLA</span>
          </div>
        </div>

        {/* Colossal Responsive Center Headline */}
        <div className="space-y-3 max-w-4xl mx-auto">
          <span className="text-xs font-mono tracking-widest text-neutral-500 uppercase block">
            [ UNISEX SALON BY HUMA BILAL 🖤 ]
          </span>
          <h1 className="text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-syne font-extrabold text-black tracking-tight leading-[1.05] uppercase break-words">
            HBSTUDIO UNISEX SALON
          </h1>
          <h2 className="text-lg sm:text-2xl md:text-3xl font-syne font-bold text-neutral-600 tracking-wider uppercase">
            HAIR EXPERTS AZEEM & ZIYAUL • BEAUTY EXPERTS SONALI & DOLLY
          </h2>
          <p className="text-neutral-600 text-xs sm:text-sm md:text-base max-w-xl mx-auto font-normal leading-relaxed">
            Anatomical dry-sculpt cutting for men & women, dimensional balayage, skin radiance facials, and clinical beauty rituals in Baramulla.
          </p>
        </div>

        {/* Primary Action Buttons */}
        <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
          <button
            onClick={onOpenBooking}
            className="btn-black px-7 py-3.5 text-xs font-syne font-bold uppercase tracking-widest flex items-center space-x-3 cursor-pointer shadow-xl"
          >
            <span>BOOK AN APPOINTMENT</span>
            <ArrowDownRight className="w-4 h-4" />
          </button>

          <a
            href="#services"
            className="interactive px-7 py-3.5 border border-neutral-300 text-black text-xs font-mono font-bold uppercase tracking-widest hover:border-black transition-colors"
          >
            EXPLORE MENU & PRICING
          </a>
        </div>

      </div>
    </section>
  );
}
