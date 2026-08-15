import React, { useState } from 'react';
import { Calculator, Check, Plus, ArrowRight, Sparkles } from 'lucide-react';
import { SERVICES, ADDONS } from '../data/studioData';

export default function ServicesCalculator({ onOpenBooking }) {
  const [selectedBaseService, setSelectedBaseService] = useState(SERVICES[0]);
  const [selectedAddons, setSelectedAddons] = useState([]);

  const toggleAddon = (addon) => {
    if (selectedAddons.find(a => a.id === addon.id)) {
      setSelectedAddons(selectedAddons.filter(a => a.id !== addon.id));
    } else {
      setSelectedAddons([...selectedAddons, addon]);
    }
  };

  const calculateTotal = () => {
    const base = selectedBaseService.basePrice || 280;
    const addonsTotal = selectedAddons.reduce((sum, a) => sum + a.price, 0);
    return base + addonsTotal;
  };

  return (
    <section id="calculator" className="py-24 px-6 md:px-12 bg-black border-b border-neutral-800 relative">
      <div className="max-w-7xl mx-auto space-y-16">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-neutral-800 pb-8">
          <div>
            <div className="inline-flex items-center space-x-2 px-3.5 py-1 bg-neutral-900 border border-neutral-800 rounded-full text-xs font-semibold text-neutral-300 mb-3">
              <Calculator className="w-3.5 h-3.5 text-champagne" />
              <span>CUSTOM EXPERIENCE CALCULATOR</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-syne font-bold text-white tracking-tight">
              Build Your Salon Package
            </h2>
          </div>
          <p className="text-neutral-400 text-sm max-w-md font-normal">
            Customize your session by adding targeted treatments and VIP suite upgrades with real-time price calculation.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Left Selectors (7 Cols) */}
          <div className="lg:col-span-7 space-y-8">
            {/* Step 1: Base Service */}
            <div className="space-y-4">
              <label className="text-xs font-bold text-neutral-400 uppercase tracking-wider block">
                1. CHOOSE BASE SERVICE
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {SERVICES.map((s) => (
                  <div
                    key={s.id}
                    onClick={() => setSelectedBaseService(s)}
                    className={`p-5 rounded-2xl border transition-all cursor-pointer space-y-2 ${
                      selectedBaseService.id === s.id
                        ? 'border-champagne bg-neutral-900/80 shadow-lg'
                        : 'border-neutral-800 bg-neutral-950/40 hover:border-neutral-700'
                    }`}
                  >
                    <div className="flex justify-between items-start">
                      <h4 className="text-base font-syne font-bold text-white">{s.title}</h4>
                      <span className="text-xs font-bold text-champagne">{s.price}</span>
                    </div>
                    <p className="text-xs text-neutral-400 font-normal leading-relaxed">
                      {s.subtitle}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Step 2: Add-on Upgrades */}
            <div className="space-y-4 pt-4 border-t border-neutral-900">
              <label className="text-xs font-bold text-neutral-400 uppercase tracking-wider block">
                2. OPTIONAL SUITE & TREATMENT ADD-ONS
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {ADDONS.map((addon) => {
                  const isSelected = selectedAddons.some(a => a.id === addon.id);
                  return (
                    <div
                      key={addon.id}
                      onClick={() => toggleAddon(addon)}
                      className={`p-4 rounded-xl border transition-all cursor-pointer flex items-center justify-between ${
                        isSelected
                          ? 'border-white bg-neutral-900 text-white'
                          : 'border-neutral-800 bg-neutral-950/40 text-neutral-400 hover:border-neutral-700 hover:text-white'
                      }`}
                    >
                      <div className="flex items-center space-x-3">
                        <div className={`w-5 h-5 rounded-md flex items-center justify-center border ${
                          isSelected ? 'bg-white text-black border-white' : 'border-neutral-700'
                        }`}>
                          {isSelected && <Check className="w-3.5 h-3.5" />}
                        </div>
                        <span className="text-xs font-semibold text-white">{addon.name}</span>
                      </div>
                      <span className="text-xs font-bold text-champagne">+${addon.price}</span>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Right Live Price Summary Box (5 Cols) */}
          <div className="lg:col-span-5 glass-luxury rounded-3xl p-8 border border-neutral-800 space-y-6 sticky top-28">
            <div className="flex items-center justify-between border-b border-neutral-800 pb-4">
              <span className="text-xs font-bold text-neutral-400 uppercase tracking-wider">
                ESTIMATED INVESTMENT
              </span>
              <span className="text-xs text-champagne font-semibold">SUITE INCLUDED</span>
            </div>

            <div className="space-y-3 text-xs">
              <div className="flex justify-between text-neutral-300">
                <span>Base ({selectedBaseService.title}):</span>
                <span className="font-semibold text-white">${selectedBaseService.basePrice}</span>
              </div>

              {selectedAddons.length > 0 && (
                <div className="space-y-1.5 pt-2 border-t border-neutral-800/80">
                  <span className="text-neutral-500 font-semibold block">Add-ons:</span>
                  {selectedAddons.map(a => (
                    <div key={a.id} className="flex justify-between text-neutral-300">
                      <span>+ {a.name}</span>
                      <span className="text-champagne font-semibold">+${a.price}</span>
                    </div>
                  ))}
                </div>
              )}

              <div className="pt-4 border-t border-neutral-800 flex items-baseline justify-between">
                <span className="text-sm font-syne font-bold text-white">TOTAL SESSION INVESTMENT:</span>
                <span className="text-3xl font-syne font-extrabold text-champagne">
                  ${calculateTotal()}
                </span>
              </div>
            </div>

            <button
              onClick={onOpenBooking}
              className="btn-champagne w-full py-4 rounded-xl text-xs uppercase tracking-wider flex items-center justify-center space-x-2 cursor-pointer shadow-xl"
            >
              <span>RESERVE CUSTOM PACKAGE (${calculateTotal()})</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
