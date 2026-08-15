import React from 'react';
import { Shield, GlassWater, Sparkles, Car, Check } from 'lucide-react';
import { AMENITIES } from '../data/studioData';

export default function Amenities() {
  return (
    <section className="py-24 px-6 md:px-12 bg-white border-b border-neutral-200">
      <div className="max-w-7xl mx-auto space-y-16">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <span className="text-xs font-mono text-neutral-500 uppercase tracking-widest block">
            [ STUDIO EXPERIENCE & COMFORT ]
          </span>
          <h2 className="text-4xl md:text-5xl font-syne font-bold text-black tracking-tight uppercase">
            Salon Amenities & Perks
          </h2>
          <p className="text-neutral-600 text-sm font-normal">
            Designed for guests who value hyper-personalized care, quiet relaxation, and seamless expert service.
          </p>
        </div>

        {/* Amenities Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {AMENITIES.map((item, idx) => (
            <div
              key={idx}
              className="card-light p-8 space-y-5 flex flex-col justify-between"
            >
              <div className="space-y-4">
                <span className="text-xs font-mono text-neutral-500 block">[ 0{idx + 1} ]</span>
                <h3 className="text-lg font-syne font-bold text-black uppercase">
                  {item.title}
                </h3>
                <p className="text-xs text-neutral-600 font-normal leading-relaxed">
                  {item.description}
                </p>
              </div>

              <div className="pt-4 border-t border-neutral-200 flex items-center space-x-2 text-xs font-mono text-neutral-600">
                <Check className="w-4 h-4 text-black" />
                <span>INCLUDED WITH SESSION</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
