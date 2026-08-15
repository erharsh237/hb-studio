import React from 'react';
import { Star, Quote, ShieldCheck } from 'lucide-react';
import { TESTIMONIALS } from '../data/studioData';

export default function Testimonials() {
  return (
    <section className="py-24 px-6 md:px-12 bg-neutral-950 border-b border-neutral-800">
      <div className="max-w-7xl mx-auto space-y-16">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <div className="inline-flex items-center space-x-2 px-3.5 py-1 bg-neutral-900 border border-neutral-800 rounded-full text-xs font-semibold text-neutral-300">
            <Star className="w-3.5 h-3.5 fill-champagne text-champagne" />
            <span>VERIFIED VIP CLIENT REVIEWS</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-syne font-bold text-white tracking-tight">
            Trusted by Fashion Editors & Discerning Clients
          </h2>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {TESTIMONIALS.map((t) => (
            <div
              key={t.id}
              className="glass-luxury rounded-3xl p-8 space-y-6 border border-neutral-800 flex flex-col justify-between hover:border-neutral-600 transition-all duration-300"
            >
              <div className="space-y-4">
                {/* Rating Stars */}
                <div className="flex space-x-1">
                  {[...Array(t.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-champagne text-champagne" />
                  ))}
                </div>

                <p className="text-xs text-neutral-300 leading-relaxed font-normal italic">
                  “{t.text}”
                </p>
              </div>

              {/* Client Profile */}
              <div className="pt-4 border-t border-neutral-800/80 flex items-center space-x-4">
                <img
                  src={t.avatar}
                  alt={t.client}
                  className="w-11 h-11 rounded-full object-cover border border-champagne"
                />
                <div>
                  <h4 className="text-sm font-syne font-bold text-white">{t.client}</h4>
                  <span className="text-xs text-neutral-400 block">{t.role}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
