import React from 'react';

export default function Philosophy() {
  const PILLARS = [
    {
      num: "01",
      title: "HUMA BILAL CREATIVE DIRECTION",
      desc: "Conceived by Huma Bilal to deliver single-client focus, soundproof suite anonymity, and precision anatomical dry sculpting for both men and women."
    },
    {
      num: "02",
      title: "HAIR EXPERTS AZEEM & ZIYAUL (M/W)",
      desc: "Master hair sculptors specializing in cranial bone geometry dry cuts, razor texturizing, zero-ammonia platinum balayage, and dimensional color chemistry."
    },
    {
      num: "03",
      title: "BEAUTY EXPERTS SONALI & DOLLY",
      desc: "Clinical skin & beauty specialists offering high-definition dermoscopy scans, cryotherapy glow facials, and trichology scalp therapies."
    }
  ];

  return (
    <section id="philosophy" className="py-24 px-6 md:px-12 bg-white border-b border-neutral-200">
      <div className="max-w-7xl mx-auto space-y-16">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-neutral-200 pb-8">
          <div>
            <span className="text-xs font-mono text-neutral-500 tracking-widest uppercase block mb-2">
              [ SALON PHILOSOPHY & ARTISTRY ]
            </span>
            <h2 className="text-4xl md:text-5xl font-syne font-bold text-black tracking-tight uppercase">
              The Architecture of Beauty
            </h2>
          </div>
          <p className="text-neutral-600 text-sm max-w-md font-normal">
            HBSTUDIO Unisex Salon by Huma Bilal rejects mass-market salon noise in favor of dedicated master craftsmanship.
          </p>
        </div>

        {/* Founder Quote Feature */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center card-light p-8 md:p-12 border border-neutral-200">
          <div className="lg:col-span-8 space-y-6">
            <span className="text-6xl font-serif text-neutral-400 block leading-none">“</span>
            <p className="text-2xl md:text-3xl font-syne font-bold text-black leading-snug italic -mt-6">
              Hair & skin architecture is the organic sculpture we wear every single day. It requires precision master craftsmanship and intuition.
            </p>
            <div className="pt-4 flex items-center space-x-4">
              <div className="w-8 h-px bg-black" />
              <div>
                <span className="block text-sm font-syne font-bold text-black uppercase tracking-wider">
                  Huma Bilal 🖤
                </span>
                <span className="block text-xs font-mono text-neutral-500">
                  Founder & Creative Director, HBSTUDIO Unisex Salon
                </span>
              </div>
            </div>
          </div>
          <div className="lg:col-span-4 border-l border-neutral-200 pl-0 lg:pl-10 space-y-4 text-xs font-mono text-neutral-700">
            <div className="flex justify-between py-2 border-b border-neutral-200">
              <span className="text-neutral-500">FOUNDER</span>
              <span className="text-black font-bold">HUMA BILAL</span>
            </div>
            <div className="flex justify-between py-2 border-b border-neutral-200">
              <span className="text-neutral-500">HAIR EXPERTS (M/W)</span>
              <span className="text-black font-bold">AZEEM • ZIYAUL</span>
            </div>
            <div className="flex justify-between py-2 border-b border-neutral-200">
              <span className="text-neutral-500">BEAUTY EXPERTS</span>
              <span className="text-black font-bold">SONALI • DOLLY</span>
            </div>
            <div className="flex justify-between py-2">
              <span className="text-neutral-500">FORMULATION</span>
              <span className="text-black font-bold">100% ORGANIC & ZERO-AMMONIA</span>
            </div>
          </div>
        </div>

        {/* 3 Pillars Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {PILLARS.map((pillar) => (
            <div
              key={pillar.num}
              className="card-light p-8 border border-neutral-200 space-y-4 hover:border-black transition-all duration-300"
            >
              <span className="text-xs font-mono text-neutral-500 block">
                [ PILLAR {pillar.num} ]
              </span>
              <h3 className="text-xl font-syne font-bold text-black uppercase">
                {pillar.title}
              </h3>
              <p className="text-xs text-neutral-600 font-normal leading-relaxed">
                {pillar.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
