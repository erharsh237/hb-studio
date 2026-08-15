import React, { useState } from 'react';
import { Check } from 'lucide-react';
import { STUDIO_INFO } from '../data/studioData';

export default function Footer({ onOpenBooking }) {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (email) {
      setSubscribed(true);
      setEmail('');
    }
  };

  return (
    <footer className="bg-black text-white pt-24 pb-12 px-6 md:px-12 border-t border-neutral-900 relative">
      <div className="max-w-7xl mx-auto space-y-20">
        {/* Top Newsletter & Links Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Newsletter Section */}
          <div className="lg:col-span-6 space-y-6">
            <span className="text-xs font-mono text-neutral-400 tracking-widest uppercase block">
              [ APPOINTMENT DOSSIERS & NEWSLETTER ]
            </span>
            <h3 className="text-3xl font-syne font-bold text-white uppercase">
              Subscribe to HBSTUDIO Journal
            </h3>
            <form onSubmit={handleSubscribe} className="flex max-w-md">
              <input
                type="email"
                required
                placeholder="Enter email address..."
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full p-3.5 bg-neutral-950 border border-neutral-800 text-white font-sans text-xs focus:outline-none focus:border-white"
              />
              <button
                type="submit"
                className="btn-bw-primary px-6 text-xs uppercase tracking-widest flex-shrink-0 cursor-pointer"
              >
                {subscribed ? <Check className="w-4 h-4" /> : 'SUBSCRIBE'}
              </button>
            </form>
            {subscribed && (
              <p className="text-xs font-mono text-neutral-400">
                ✓ Added to private guest list.
              </p>
            )}
          </div>

          {/* Global Studio Locations */}
          <div className="lg:col-span-6 grid grid-cols-2 sm:grid-cols-3 gap-6 text-xs font-mono">
            <div className="space-y-3">
              <span className="text-neutral-500 block uppercase">[ BARAMULLA, 193101 ]</span>
              <p className="text-neutral-300">684W+37P, Baramulla</p>
              <p className="text-neutral-500">{STUDIO_INFO.phone}</p>
            </div>

            <div className="space-y-3">
              <span className="text-neutral-500 block uppercase">[ MAYFAIR, LON ]</span>
              <p className="text-neutral-300">14 Berkeley Square</p>
              <p className="text-neutral-500">+44 20 7946 0912</p>
            </div>

            <div className="space-y-3">
              <span className="text-neutral-500 block uppercase">[ LE MARAIS, PAR ]</span>
              <p className="text-neutral-300">28 Rue Vieille du Temple</p>
              <p className="text-neutral-500">+33 1 42 68 55 00</p>
            </div>
          </div>
        </div>

        {/* Official Crest Logo Wordmark */}
        <div className="border-t border-neutral-900 pt-12 text-center flex flex-col items-center justify-center space-y-6">
          <div className="w-36 h-36 md:w-44 md:h-44 text-white opacity-90 hover:opacity-100 transition-opacity">
            <img src="/logo.svg" alt="HB Studio Official Logo" className="w-full h-full object-contain filter invert" />
          </div>
          <h2 className="text-3xl sm:text-5xl font-syne font-extrabold text-white tracking-tight uppercase">
            HB STUDIO
          </h2>
          <span className="text-xs font-mono tracking-widest text-neutral-400 uppercase">
            LUXURY HAIR ARCHITECTURE & PRIVATE SUITES
          </span>
        </div>

        {/* Bottom Legal Bar */}
        <div className="flex flex-col sm:flex-row items-center justify-between text-xs font-mono text-neutral-500 pt-6 border-t border-neutral-950 space-y-4 sm:space-y-0">
          <div>
            © {new Date().getFullYear()} HB STUDIO LLC. ALL RIGHTS RESERVED.
          </div>
          <div className="flex space-x-6">
            <a href="#" className="hover:text-white transition-colors">PRIVACY POLICY</a>
            <a href="#" className="hover:text-white transition-colors">TERMS OF SERVICE</a>
            <a href="#" className="hover:text-white transition-colors">ACCESSIBILITY</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
