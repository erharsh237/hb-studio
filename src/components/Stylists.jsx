import React from 'react';
import { ArrowRight } from 'lucide-react';
import { STYLISTS } from '../data/studioData';

export default function Stylists({ onSelectStylist }) {
  return (
    <section id="stylists" className="py-24 px-6 md:px-12 bg-white border-b border-neutral-200">
      <div className="max-w-7xl mx-auto space-y-16">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-neutral-200 pb-8">
          <div>
            <span className="text-xs font-mono text-neutral-500 tracking-widest uppercase block mb-2">
              [ MASTER ARTISANS ]
            </span>
            <h2 className="text-4xl md:text-5xl font-syne font-bold text-black tracking-tight uppercase">
              Sculptors & Colorists
            </h2>
          </div>
          <p className="text-neutral-600 text-sm max-w-md font-normal">
            Single-client focus per session. No overlapping appointments.
          </p>
        </div>

        {/* Stylists Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {STYLISTS.map((stylist) => (
            <div
              key={stylist.id}
              className="card-light overflow-hidden flex flex-col justify-between group"
            >
              {/* B&W Image */}
              <div className="relative aspect-[4/5] overflow-hidden grayscale contrast-125">
                <img
                  src={stylist.image}
                  alt={stylist.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

                {/* Status Badge */}
                <div className="absolute top-4 left-4 inline-flex items-center space-x-1.5 px-3 py-1 bg-white border border-neutral-200 text-xs font-semibold text-black shadow-sm">
                  <span className="w-2 h-2 rounded-full bg-black animate-pulse" />
                  <span>{stylist.status}</span>
                </div>

                {/* Name & Role overlay */}
                <div className="absolute bottom-4 left-4 right-4 space-y-0.5">
                  <span className="text-[10px] font-mono tracking-widest text-neutral-300 block uppercase">
                    {stylist.role}
                  </span>
                  <h3 className="text-2xl font-syne font-bold text-white uppercase">
                    {stylist.name}
                  </h3>
                </div>
              </div>

              {/* Details & Action */}
              <div className="p-6 space-y-5">
                <div className="space-y-2">
                  <span className="text-[10px] font-mono text-neutral-500 uppercase block">
                    SPECIALTY & TECHNIQUE
                  </span>
                  <p className="text-xs text-neutral-700 leading-relaxed">
                    {stylist.specialty}
                  </p>
                </div>

                <div className="flex items-center justify-between text-xs text-neutral-600 py-2 border-t border-neutral-200 font-mono">
                  <span>EXPERIENCE:</span>
                  <span className="text-black font-bold">{stylist.experience}</span>
                </div>

                <button
                  onClick={() => onSelectStylist(stylist)}
                  className="btn-black w-full py-3.5 text-xs uppercase tracking-wider flex items-center justify-center space-x-2 cursor-pointer shadow-md"
                >
                  <span>BOOK WITH {stylist.name.split(' ')[0].toUpperCase()}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
