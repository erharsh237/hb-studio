import React from 'react';
import { MapPin, Navigation, Car, Shield, Phone, Mail, ExternalLink } from 'lucide-react';
import { STUDIO_INFO } from '../data/studioData';

export default function Location() {
  return (
    <section id="location" className="py-24 px-6 md:px-12 bg-white border-b border-neutral-200">
      <div className="max-w-7xl mx-auto space-y-16">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-neutral-200 pb-8">
          <div>
            <span className="text-xs font-mono text-neutral-500 tracking-widest uppercase block mb-2">
              [ LOCATION & ACCESS ]
            </span>
            <h2 className="text-4xl md:text-5xl font-syne font-bold text-black tracking-tight uppercase">
              Baramulla Salon
            </h2>
          </div>
          <div className="flex items-center space-x-3 text-xs font-mono text-black font-semibold">
            <span className="w-2.5 h-2.5 rounded-full bg-black animate-pulse" />
            <span>OPEN TODAY FOR APPOINTMENTS</span>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
          {/* Left Studio Coordinates & Details (5 cols) */}
          <div className="lg:col-span-5 border border-neutral-200 bg-neutral-50 p-8 space-y-8 flex flex-col justify-between">
            <div className="space-y-6">
              <div className="space-y-2">
                <span className="text-[10px] font-mono text-neutral-500 block uppercase">
                  ADDRESS & LOCATION
                </span>
                <p className="text-2xl font-syne font-bold text-black uppercase leading-tight">
                  {STUDIO_INFO.address}
                </p>
                <p className="text-xs font-mono text-neutral-600">
                  {STUDIO_INFO.city} — PLUS CODE: {STUDIO_INFO.coordinates}
                </p>
              </div>

              <div className="space-y-3 pt-4 border-t border-neutral-200 text-xs text-neutral-700 font-normal">
                <div className="flex items-start space-x-3">
                  <Car className="w-4 h-4 text-black flex-shrink-0 mt-0.5" />
                  <div>
                    <span className="font-bold text-black block">CONVENIENT PARKING</span>
                    <span>Parking space available near Sultan Complex at NH1A main road entrance.</span>
                  </div>
                </div>

                <div className="flex items-start space-x-3 pt-2">
                  <Shield className="w-4 h-4 text-black flex-shrink-0 mt-0.5" />
                  <div>
                    <span className="font-bold text-black block">2ND FLOOR LANDMARK</span>
                    <span>Located on 2nd Floor, Sultan Complex, adjacent to Caraippa Park.</span>
                  </div>
                </div>
              </div>

              {/* Operating Hours */}
              <div className="space-y-3 pt-4 border-t border-neutral-200 text-xs font-mono">
                <span className="text-[10px] text-neutral-500 block uppercase">
                  OPERATING HOURS
                </span>
                <div className="flex justify-between py-1 border-b border-neutral-200 text-neutral-700">
                  <span>MONDAY — FRIDAY</span>
                  <span>{STUDIO_INFO.hours.weekday}</span>
                </div>
                <div className="flex justify-between py-1 border-b border-neutral-200 text-neutral-700">
                  <span>SATURDAY</span>
                  <span>{STUDIO_INFO.hours.saturday}</span>
                </div>
                <div className="flex justify-between py-1 text-neutral-700">
                  <span>SUNDAY</span>
                  <span>{STUDIO_INFO.hours.sunday}</span>
                </div>
              </div>
            </div>

            {/* Direct Contact */}
            <div className="pt-6 border-t border-neutral-200 flex items-center justify-between text-xs font-mono text-neutral-600">
              <a href={`tel:${STUDIO_INFO.phone}`} className="hover:text-black flex items-center space-x-2">
                <Phone className="w-3.5 h-3.5 text-black" />
                <span>{STUDIO_INFO.phone}</span>
              </a>
              <a href={`mailto:${STUDIO_INFO.email}`} className="hover:text-black flex items-center space-x-2">
                <Mail className="w-3.5 h-3.5 text-black" />
                <span>CONCIERGE</span>
              </a>
            </div>
          </div>

          {/* Right Clickable Google Map Display Container (7 cols) */}
          <a
            href={STUDIO_INFO.googleMapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="lg:col-span-7 border border-neutral-200 bg-neutral-100 relative min-h-[420px] flex items-center justify-center overflow-hidden group cursor-pointer"
          >
            <div className="absolute inset-0 opacity-25 bg-[radial-gradient(#000000_1px,transparent_1px)] [background-size:16px_16px]" />

            {/* Map Roads Vector Visual */}
            <svg className="absolute inset-0 w-full h-full stroke-neutral-300 fill-none" strokeWidth="1.5">
              <path d="M 0 100 Q 250 150 500 100 T 1000 120" />
              <path d="M 0 300 L 1000 280" />
              <path d="M 200 0 L 180 600" strokeWidth="3" className="stroke-neutral-400" />
              <path d="M 600 0 L 620 600" />
              <path d="M 400 0 L 380 600" />
              <circle cx="380" cy="285" r="45" strokeDasharray="4 4" className="stroke-neutral-400" />
            </svg>

            {/* Interactive Pin Badge */}
            <div className="relative z-10 flex flex-col items-center space-y-3 transform group-hover:scale-105 transition-transform duration-300">
              <div className="relative">
                <span className="absolute -inset-4 rounded-full bg-black/10 animate-ping" />
                <div className="relative w-16 h-16 bg-black text-white rounded-2xl p-2.5 flex items-center justify-center shadow-2xl">
                  <img src="/logo.svg" alt="HB Studio Pin" className="w-full h-full object-contain filter invert" />
                </div>
              </div>

              <div className="bg-white/95 border border-neutral-300 px-5 py-3 text-center backdrop-blur-md shadow-xl max-w-xs space-y-1">
                <span className="block text-xs font-syne font-extrabold text-black uppercase">
                  HBSTUDIO UNISEX SALON
                </span>
                <span className="block text-[10px] font-mono text-neutral-600 uppercase">
                  SULTAN COMPLEX, 2ND FLOOR, NH1A
                </span>
                <span className="inline-flex items-center space-x-1 text-[10px] font-mono font-bold text-black border-t border-neutral-200 pt-1.5 mt-1">
                  <span>CLICK TO VIEW ON GOOGLE MAPS</span>
                  <ExternalLink className="w-3 h-3" />
                </span>
              </div>
            </div>

            <div className="absolute bottom-4 left-4 text-[10px] font-mono text-neutral-500 tracking-widest uppercase">
              [ GOOGLE MAPS LOCATION // 684W+37P BARAMULLA ]
            </div>
          </a>
        </div>
      </div>
    </section>
  );
}
