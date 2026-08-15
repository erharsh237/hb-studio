import React, { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { TRANSFORMATIONS } from '../data/studioData';

export default function Transformations({ onOpenBooking }) {
  const [activeItem, setActiveItem] = useState(TRANSFORMATIONS[0]);
  const [sliderPos, setSliderPos] = useState(50);
  const [isDragging, setIsDragging] = useState(false);

  const handleDrag = (e) => {
    if (!isDragging && e.type !== 'click') return;
    const rect = e.currentTarget.getBoundingClientRect();
    const clientX = e.touches ? e.touches[0].clientX : e.clientX;
    const x = Math.max(0, Math.min(clientX - rect.left, rect.width));
    const percent = (x / rect.width) * 100;
    setSliderPos(percent);
  };

  return (
    <section id="transformations" className="py-24 px-6 md:px-12 bg-white border-b border-neutral-200">
      <div className="max-w-7xl mx-auto space-y-12">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-neutral-200 pb-8">
          <div>
            <span className="text-xs font-mono text-neutral-500 tracking-widest uppercase block mb-2">
              [ REAL CLIENT RESULTS ]
            </span>
            <h2 className="text-4xl md:text-5xl font-syne font-bold text-black tracking-tight uppercase">
              Hair Transformations
            </h2>
          </div>

          {/* Switcher Tabs */}
          <div className="flex flex-wrap gap-2">
            {TRANSFORMATIONS.map((t, idx) => (
              <button
                key={t.id}
                onClick={() => {
                  setActiveItem(t);
                  setSliderPos(50);
                }}
                className={`interactive px-4 py-2 text-xs font-semibold border transition-all cursor-pointer ${
                  activeItem.id === t.id
                    ? 'bg-black text-white border-black'
                    : 'bg-white text-neutral-600 border-neutral-200 hover:text-black hover:border-black'
                }`}
              >
                LOOK 0{idx + 1}: {t.category.toUpperCase()}
              </button>
            ))}
          </div>
        </div>

        {/* Comparison Container */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Slider Display */}
          <div className="lg:col-span-7 space-y-4">
            <div
              className="relative aspect-[4/3] overflow-hidden border border-neutral-200 bg-neutral-100 select-none grayscale contrast-125 shadow-md"
              onMouseDown={() => setIsDragging(true)}
              onMouseUp={() => setIsDragging(false)}
              onMouseLeave={() => setIsDragging(false)}
              onMouseMove={handleDrag}
              onTouchStart={() => setIsDragging(true)}
              onTouchEnd={() => setIsDragging(false)}
              onTouchMove={handleDrag}
              onClick={handleDrag}
            >
              {/* After Image */}
              <img
                src={activeItem.afterImage}
                alt="After Transformation"
                className="absolute inset-0 w-full h-full object-cover pointer-events-none"
              />

              {/* Before Image */}
              <div
                className="absolute inset-0 overflow-hidden pointer-events-none"
                style={{ width: `${sliderPos}%` }}
              >
                <img
                  src={activeItem.beforeImage}
                  alt="Before Transformation"
                  className="absolute inset-0 w-full h-full object-cover"
                  style={{ width: '100%', maxWidth: 'none' }}
                />
              </div>

              {/* Divider Line & Handle */}
              <div
                className="absolute top-0 bottom-0 w-1 bg-black flex items-center justify-center pointer-events-none shadow-lg"
                style={{ left: `${sliderPos}%` }}
              >
                <div className="w-8 h-8 bg-black text-white flex items-center justify-center font-bold text-xs shadow-2xl">
                  ↔
                </div>
              </div>

              <div className="absolute top-4 left-4 px-3 py-1 bg-white text-black text-[10px] font-mono tracking-widest border border-neutral-200 pointer-events-none shadow-sm">
                BEFORE
              </div>
              <div className="absolute top-4 right-4 px-3 py-1 bg-black text-white font-bold text-[10px] tracking-widest pointer-events-none shadow-sm">
                AFTER (COUTURE RESULT)
              </div>
            </div>

            {/* Range Slider Drag Control */}
            <div className="space-y-2">
              <input
                type="range"
                min="0"
                max="100"
                value={sliderPos}
                onChange={(e) => setSliderPos(Number(e.target.value))}
                className="w-full h-1 bg-neutral-200 appearance-none cursor-pointer accent-black"
              />
              <div className="flex justify-between text-[10px] font-mono text-neutral-500 uppercase">
                <span>← SLIDE TO VIEW BEFORE</span>
                <span>SLIDE TO VIEW AFTER →</span>
              </div>
            </div>
          </div>

          {/* Specs Card */}
          <div className="lg:col-span-5 card-light p-8 space-y-6">
            <div className="space-y-2">
              <span className="text-xs font-bold text-neutral-500 uppercase tracking-wider block">
                {activeItem.category}
              </span>
              <h3 className="text-2xl font-syne font-bold text-black uppercase">
                {activeItem.title}
              </h3>
            </div>

            <div className="space-y-3 text-xs text-neutral-700">
              <div className="flex justify-between py-2 border-b border-neutral-200">
                <span className="text-neutral-500">MASTER STYLIST:</span>
                <span className="font-bold text-black">{activeItem.stylist}</span>
              </div>

              <div className="flex justify-between py-2 border-b border-neutral-200">
                <span className="text-neutral-500">DURATION:</span>
                <span className="font-bold text-black">{activeItem.duration}</span>
              </div>

              <div className="pt-2">
                <span className="text-xs font-bold text-neutral-500 block mb-2 uppercase">
                  TECHNIQUE NOTES
                </span>
                <p className="text-xs text-neutral-700 leading-relaxed bg-white p-4 border border-neutral-200">
                  {activeItem.notes}
                </p>
              </div>
            </div>

            <button
              onClick={onOpenBooking}
              className="btn-black w-full py-4 text-xs uppercase tracking-wider flex items-center justify-center space-x-2 cursor-pointer shadow-md"
            >
              <span>GET A SIMILAR TRANSFORMATION</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
