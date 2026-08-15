import React, { useState } from 'react';
import { ArrowRight, Check, Clock } from 'lucide-react';
import { SERVICES } from '../data/studioData';

export default function Services({ onSelectService }) {
  const [selectedService, setSelectedService] = useState(null);

  return (
    <section id="services" className="py-24 px-6 md:px-12 bg-white border-b border-neutral-200">
      <div className="max-w-7xl mx-auto space-y-16">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-neutral-200 pb-8">
          <div>
            <span className="text-xs font-mono text-neutral-500 tracking-widest uppercase block mb-2">
              [ TREATMENT CATALOG ]
            </span>
            <h2 className="text-4xl md:text-5xl font-syne font-bold text-black tracking-tight uppercase">
              Couture Menu & Pricing
            </h2>
          </div>
          <p className="text-neutral-600 text-sm max-w-md font-normal">
            All appointments include microscopic scalp diagnostic scan, organic botanical refreshers, and personalized expert care.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {SERVICES.map((service) => (
            <div
              key={service.id}
              className="card-light p-8 space-y-6 flex flex-col justify-between"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-neutral-500 uppercase tracking-wider">
                    {service.category}
                  </span>
                  {service.popular && (
                    <span className="px-3 py-1 bg-black text-white font-bold text-[10px] uppercase tracking-wider">
                      POPULAR
                    </span>
                  )}
                </div>

                <div className="space-y-1">
                  <h3 className="text-2xl font-syne font-bold text-black uppercase">
                    {service.title}
                  </h3>
                  <p className="text-xs text-neutral-500">
                    {service.subtitle}
                  </p>
                </div>

                <p className="text-xs text-neutral-700 leading-relaxed font-normal">
                  {service.description}
                </p>

                {/* Duration & Price Tags */}
                <div className="flex items-center space-x-4 pt-2">
                  <div className="flex items-center space-x-1.5 px-3 py-1.5 bg-white border border-neutral-200 text-xs font-semibold text-neutral-700">
                    <Clock className="w-3.5 h-3.5 text-black" />
                    <span>{service.duration}</span>
                  </div>
                  <div className="px-4 py-1.5 bg-black text-white font-bold text-sm">
                    {service.price}
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="space-y-3 pt-4 border-t border-neutral-200">
                <button
                  onClick={() => onSelectService(service)}
                  className="btn-black w-full py-3.5 text-xs uppercase tracking-wider flex items-center justify-center space-x-2 cursor-pointer shadow-md"
                >
                  <span>BOOK TREATMENT</span>
                  <ArrowRight className="w-4 h-4" />
                </button>

                <button
                  onClick={() => setSelectedService(selectedService?.id === service.id ? null : service)}
                  className="btn-outline-dark w-full py-2.5 text-xs uppercase tracking-wider text-center cursor-pointer"
                >
                  {selectedService?.id === service.id ? 'HIDE DETAILS' : 'VIEW INCLUDED PERKS'}
                </button>

                {/* Expanded Details */}
                {selectedService?.id === service.id && (
                  <div className="pt-4 border-t border-neutral-200 space-y-2 bg-white p-4 border border-neutral-200">
                    <span className="text-[10px] font-mono text-neutral-500 uppercase block mb-2">
                      INCLUDED IN THIS SESSION:
                    </span>
                    {service.includes.map((item, idx) => (
                      <div key={idx} className="flex items-center space-x-2 text-xs text-neutral-800">
                        <Check className="w-3.5 h-3.5 text-black flex-shrink-0" />
                        <span>{item}</span>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
