import React, { useState, useEffect } from 'react';
import { Menu, X, Phone } from 'lucide-react';
import { STUDIO_INFO } from '../data/studioData';

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
          scrolled
            ? 'bg-white/95 backdrop-blur-xl border-b border-neutral-200 py-3 shadow-sm'
            : 'bg-white/90 backdrop-blur-md border-b border-neutral-100 py-4'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 md:px-12 flex items-center justify-between h-12">
          {/* Left Navigation Links Group */}
          <nav className="hidden lg:flex items-center space-x-8 text-xs font-mono font-bold tracking-widest text-neutral-700 uppercase">
            <a
              href="#transformations"
              className="hover:text-black transition-colors py-1 border-b-2 border-transparent hover:border-black"
            >
              TRANSFORMATIONS
            </a>
            <a
              href="#services"
              className="hover:text-black transition-colors py-1 border-b-2 border-transparent hover:border-black"
            >
              SERVICES
            </a>
            <a
              href="#stylists"
              className="hover:text-black transition-colors py-1 border-b-2 border-transparent hover:border-black"
            >
              ARTISANS
            </a>
          </nav>

          {/* Center Official Crown Crest Logo (Increased size, rounded edges, logo only) */}
          <a href="#" className="flex items-center group flex-shrink-0" aria-label="HBSTUDIO Home">
            <div className="w-14 h-14 bg-black text-white p-2.5 rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300 shadow-lg">
              <img src="/logo.svg" alt="HB Studio Crown Crest" className="w-full h-full object-contain filter invert" />
            </div>
          </a>

          {/* Right Navigation Links & Phone Group */}
          <div className="hidden lg:flex items-center space-x-8 text-xs font-mono font-bold tracking-widest text-neutral-700 uppercase">
            <a
              href="#gallery"
              className="hover:text-black transition-colors py-1 border-b-2 border-transparent hover:border-black"
            >
              LOOKBOOK
            </a>
            <a
              href="#location"
              className="hover:text-black transition-colors py-1 border-b-2 border-transparent hover:border-black"
            >
              LOCATION
            </a>
            <a
              href={`tel:${STUDIO_INFO.phone}`}
              className="flex items-center space-x-2 text-neutral-600 hover:text-black transition-colors pl-4 border-l border-neutral-200"
            >
              <Phone className="w-3.5 h-3.5 text-black" />
              <span>{STUDIO_INFO.phone}</span>
            </a>
          </div>

          {/* Mobile Menu Toggle Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2 text-black hover:text-neutral-600 focus:outline-none"
            aria-label="Toggle Navigation Menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </header>

      {/* Mobile Fullscreen Overlay */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-30 bg-white flex flex-col justify-between p-8 pt-28 lg:hidden">
          <div className="flex flex-col space-y-6 text-xl font-syne font-bold tracking-tight text-black">
            <a
              href="#transformations"
              onClick={() => setMobileMenuOpen(false)}
              className="hover:text-neutral-600 py-3 border-b border-neutral-200 uppercase flex items-center justify-between"
            >
              <span>01 // TRANSFORMATIONS</span>
            </a>
            <a
              href="#services"
              onClick={() => setMobileMenuOpen(false)}
              className="hover:text-neutral-600 py-3 border-b border-neutral-200 uppercase flex items-center justify-between"
            >
              <span>02 // SERVICES</span>
            </a>
            <a
              href="#stylists"
              onClick={() => setMobileMenuOpen(false)}
              className="hover:text-neutral-600 py-3 border-b border-neutral-200 uppercase flex items-center justify-between"
            >
              <span>03 // MASTER ARTISANS</span>
            </a>
            <a
              href="#gallery"
              onClick={() => setMobileMenuOpen(false)}
              className="hover:text-neutral-600 py-3 border-b border-neutral-200 uppercase flex items-center justify-between"
            >
              <span>04 // LOOKBOOK</span>
            </a>
            <a
              href="#location"
              onClick={() => setMobileMenuOpen(false)}
              className="hover:text-neutral-600 py-3 border-b border-neutral-200 uppercase flex items-center justify-between"
            >
              <span>05 // LOCATION</span>
            </a>
          </div>

          <div className="border-t border-neutral-200 pt-6 space-y-2 text-xs font-mono text-neutral-600">
            <div>{STUDIO_INFO.address}, {STUDIO_INFO.city}</div>
            <div className="text-black font-bold">{STUDIO_INFO.phone}</div>
          </div>
        </div>
      )}
    </>
  );
}
