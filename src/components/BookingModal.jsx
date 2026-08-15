import React, { useState } from 'react';
import { X, Check, Calendar, Clock, ChevronRight, ShieldCheck, AlertCircle } from 'lucide-react';
import confetti from 'canvas-confetti';
import { SERVICES, STYLISTS, STUDIO_INFO } from '../data/studioData';

export default function BookingModal({ isOpen, onClose, initialService, initialStylist }) {
  const dates = [
    { day: 'TUE', date: 'AUG 18', full: '2026-08-18' },
    { day: 'WED', date: 'AUG 19', full: '2026-08-19' },
    { day: 'THU', date: 'AUG 20', full: '2026-08-20' },
    { day: 'FRI', date: 'AUG 21', full: '2026-08-21' },
    { day: 'SAT', date: 'AUG 22', full: '2026-08-22' }
  ];

  const timeSlots = [
    '10:00 AM', '11:30 AM', '01:00 PM', '02:30 PM', '04:00 PM', '05:30 PM', '07:00 PM'
  ];

  const [step, setStep] = useState(1);
  const [selectedService, setSelectedService] = useState(initialService || SERVICES[0]);
  const [selectedStylist, setSelectedStylist] = useState(initialStylist || STYLISTS[0]);
  const [selectedDate, setSelectedDate] = useState(dates[0].full);
  const [selectedTime, setSelectedTime] = useState(null);
  const [clientInfo, setClientInfo] = useState({
    name: '',
    email: '',
    phone: '',
    notes: ''
  });
  const [bookingRef, setBookingRef] = useState(null);

  if (!isOpen) return null;

  const handleCompleteBooking = (e) => {
    e.preventDefault();
    if (!clientInfo.name || !clientInfo.email) return;

    const ref = `HB-${Math.floor(1000 + Math.random() * 9000)}-BRL`;
    setBookingRef(ref);
    setStep(5);

    try {
      confetti({
        particleCount: 50,
        spread: 60,
        origin: { y: 0.6 },
        colors: ['#000000', '#555555', '#999999']
      });
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-md flex items-center justify-end">
      {/* Click backdrop to exit */}
      <div className="absolute inset-0" onClick={onClose} />

      {/* Drawer Container */}
      <div className="relative w-full max-w-2xl h-full bg-white border-l border-neutral-200 flex flex-col justify-between z-10 p-6 md:p-12 overflow-y-auto text-black">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-neutral-200 pb-6">
          <div>
            <span className="text-[10px] font-mono text-neutral-500 uppercase tracking-widest block">
              [ HBSTUDIO UNISEX SALON // APPOINTMENT SYSTEM ]
            </span>
            <h2 className="text-2xl font-syne font-bold text-black uppercase">
              {step === 5 ? 'Appointment Confirmed' : `Step 0${step} of 04`}
            </h2>
          </div>
          <button
            onClick={onClose}
            className="interactive p-2 text-black hover:text-neutral-600 border border-neutral-300 rounded-full cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Progress Tracker */}
        {step < 5 && (
          <div className="py-4 grid grid-cols-4 gap-2 border-b border-neutral-200">
            {['SERVICE', 'EXPERT', 'DATE & TIME', 'CLIENT INFO'].map((label, idx) => (
              <div
                key={label}
                className={`h-1 transition-colors ${
                  step >= idx + 1 ? 'bg-black' : 'bg-neutral-200'
                }`}
              />
            ))}
          </div>
        )}

        {/* Step 1: Service Selection */}
        {step === 1 && (
          <div className="py-6 space-y-6">
            <h3 className="text-xs font-mono text-neutral-500 tracking-widest uppercase">
              SELECT TREATMENT TYPE
            </h3>
            <div className="space-y-4">
              {SERVICES.map((serv) => (
                <div
                  key={serv.id}
                  onClick={() => setSelectedService(serv)}
                  className={`interactive p-5 border transition-all cursor-pointer flex justify-between items-center ${
                    selectedService?.id === serv.id
                      ? 'border-black bg-neutral-50'
                      : 'border-neutral-200 bg-white hover:border-neutral-400'
                  }`}
                >
                  <div className="space-y-1">
                    <span className="text-[10px] font-mono text-neutral-500 block">
                      {serv.category}
                    </span>
                    <h4 className="text-lg font-syne font-bold text-black">{serv.title}</h4>
                    <p className="text-xs text-neutral-600 font-normal">
                      {serv.duration} • {serv.subtitle}
                    </p>
                  </div>
                  <span className="text-sm font-bold text-black pl-4">
                    {serv.price}
                  </span>
                </div>
              ))}
            </div>
            <button
              onClick={() => setStep(2)}
              className="btn-black w-full py-4 text-xs font-mono font-bold uppercase tracking-widest flex items-center justify-center space-x-2 cursor-pointer shadow-md"
            >
              <span>CONTINUE TO EXPERT SELECTION</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        )}

        {/* Step 2: Expert Selection */}
        {step === 2 && (
          <div className="py-6 space-y-6">
            <h3 className="text-xs font-mono text-neutral-500 tracking-widest uppercase">
              SELECT HAIR OR BEAUTY EXPERT
            </h3>
            <div className="space-y-4">
              {STYLISTS.map((stylist) => (
                <div
                  key={stylist.id}
                  onClick={() => setSelectedStylist(stylist)}
                  className={`interactive p-5 border transition-all cursor-pointer flex items-center space-x-4 ${
                    selectedStylist?.id === stylist.id
                      ? 'border-black bg-neutral-50'
                      : 'border-neutral-200 bg-white hover:border-neutral-400'
                  }`}
                >
                  <img
                    src={stylist.image}
                    alt={stylist.name}
                    className="w-14 h-14 object-cover grayscale rounded-none border border-neutral-300"
                  />
                  <div className="flex-grow space-y-0.5">
                    <span className="text-[10px] font-mono text-neutral-500 block">
                      {stylist.role}
                    </span>
                    <h4 className="text-base font-syne font-bold text-black">{stylist.name}</h4>
                    <p className="text-xs text-neutral-600 font-normal">
                      {stylist.specialty}
                    </p>
                  </div>
                  {selectedStylist?.id === stylist.id && (
                    <Check className="w-5 h-5 text-black flex-shrink-0" />
                  )}
                </div>
              ))}
            </div>

            <div className="flex space-x-4">
              <button
                onClick={() => setStep(1)}
                className="w-1/3 py-4 border border-neutral-300 text-black text-xs font-mono uppercase tracking-widest hover:border-black transition-colors cursor-pointer"
              >
                BACK
              </button>
              <button
                onClick={() => setStep(3)}
                className="btn-black w-2/3 py-4 text-xs font-mono font-bold uppercase tracking-widest flex items-center justify-center space-x-2 cursor-pointer shadow-md"
              >
                <span>CONTINUE TO SCHEDULE</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}

        {/* Step 3: Date & Time */}
        {step === 3 && (
          <div className="py-6 space-y-6">
            <h3 className="text-xs font-mono text-neutral-500 tracking-widest uppercase">
              SELECT DATE & TIME SLOT
            </h3>

            {/* Date Grid */}
            <div className="space-y-2">
              <span className="text-[10px] font-mono text-neutral-500 uppercase block">
                1. SELECT APPOINTMENT DATE
              </span>
              <div className="grid grid-cols-5 gap-2">
                {dates.map((d) => (
                  <button
                    key={d.full}
                    onClick={() => setSelectedDate(d.full)}
                    className={`p-3 border text-center transition-all cursor-pointer ${
                      selectedDate === d.full
                        ? 'border-black bg-black text-white font-bold'
                        : 'border-neutral-200 bg-white text-neutral-700 hover:border-black'
                    }`}
                  >
                    <span className="block text-[10px] font-mono">{d.day}</span>
                    <span className="block text-xs font-bold mt-1">{d.date}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Time Grid */}
            <div className="space-y-2">
              <span className="text-[10px] font-mono text-neutral-500 uppercase block flex items-center justify-between">
                <span>2. SELECT TIME SLOT *</span>
                {!selectedTime && (
                  <span className="text-xs text-red-600 font-bold flex items-center">
                    <AlertCircle className="w-3 h-3 mr-1" /> TIME SLOT REQUIRED
                  </span>
                )}
              </span>
              <div className="grid grid-cols-3 gap-3">
                {timeSlots.map((slot) => (
                  <button
                    key={slot}
                    onClick={() => setSelectedTime(slot)}
                    className={`py-3 border text-xs font-mono transition-all cursor-pointer ${
                      selectedTime === slot
                        ? 'border-black bg-black text-white font-bold shadow-md'
                        : 'border-neutral-200 bg-white text-neutral-700 hover:border-black'
                    }`}
                  >
                    {slot}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex space-x-4">
              <button
                onClick={() => setStep(2)}
                className="w-1/3 py-4 border border-neutral-300 text-black text-xs font-mono uppercase tracking-widest hover:border-black transition-colors cursor-pointer"
              >
                BACK
              </button>
              <button
                onClick={() => {
                  if (selectedTime) setStep(4);
                }}
                disabled={!selectedTime}
                className={`w-2/3 py-4 text-xs font-mono font-bold uppercase tracking-widest flex items-center justify-center space-x-2 transition-all ${
                  selectedTime
                    ? 'btn-black cursor-pointer shadow-md'
                    : 'bg-neutral-100 text-neutral-400 border border-neutral-200 cursor-not-allowed'
                }`}
              >
                <span>{selectedTime ? 'CONTINUE TO CLIENT DOSSIER' : 'SELECT A TIME SLOT TO PROCEED'}</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}

        {/* Step 4: Client Info Form */}
        {step === 4 && (
          <form onSubmit={handleCompleteBooking} className="py-6 space-y-6">
            <h3 className="text-xs font-mono text-neutral-500 tracking-widest uppercase">
              CLIENT DOSSIER & CONTACT
            </h3>

            <div className="space-y-4">
              <div>
                <label className="block text-[10px] font-mono text-neutral-500 uppercase mb-1">
                  FULL NAME *
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Victoria Sterling"
                  value={clientInfo.name}
                  onChange={(e) => setClientInfo({ ...clientInfo, name: e.target.value })}
                  className="w-full p-3 bg-neutral-50 border border-neutral-300 text-black text-sm focus:outline-none focus:border-black"
                />
              </div>

              <div>
                <label className="block text-[10px] font-mono text-neutral-500 uppercase mb-1">
                  EMAIL ADDRESS *
                </label>
                <input
                  type="email"
                  required
                  placeholder="e.g. victoria@sterling.com"
                  value={clientInfo.email}
                  onChange={(e) => setClientInfo({ ...clientInfo, email: e.target.value })}
                  className="w-full p-3 bg-neutral-50 border border-neutral-300 text-black text-sm focus:outline-none focus:border-black"
                />
              </div>

              <div>
                <label className="block text-[10px] font-mono text-neutral-500 uppercase mb-1">
                  PHONE NUMBER
                </label>
                <input
                  type="tel"
                  placeholder="+91 99064 00000"
                  value={clientInfo.phone}
                  onChange={(e) => setClientInfo({ ...clientInfo, phone: e.target.value })}
                  className="w-full p-3 bg-neutral-50 border border-neutral-300 text-black text-sm focus:outline-none focus:border-black"
                />
              </div>

              <div>
                <label className="block text-[10px] font-mono text-neutral-500 uppercase mb-1">
                  SPECIAL REQUESTS / STYLING NOTES
                </label>
                <textarea
                  rows={2}
                  placeholder="Specific hair/skin preferences, consultation requests, etc."
                  value={clientInfo.notes}
                  onChange={(e) => setClientInfo({ ...clientInfo, notes: e.target.value })}
                  className="w-full p-3 bg-neutral-50 border border-neutral-300 text-black text-sm focus:outline-none focus:border-black"
                />
              </div>
            </div>

            <div className="flex space-x-4">
              <button
                type="button"
                onClick={() => setStep(3)}
                className="w-1/3 py-4 border border-neutral-300 text-black text-xs font-mono uppercase tracking-widest hover:border-black transition-colors cursor-pointer"
              >
                BACK
              </button>
              <button
                type="submit"
                className="btn-black w-2/3 py-4 text-xs font-mono font-bold uppercase tracking-widest flex items-center justify-center space-x-2 cursor-pointer shadow-md"
              >
                <span>CONFIRM APPOINTMENT</span>
                <ShieldCheck className="w-4 h-4" />
              </button>
            </div>
          </form>
        )}

        {/* Step 5: Confirmation Screen */}
        {step === 5 && (
          <div className="py-8 space-y-8 text-center">
            <div className="w-20 h-20 bg-black text-white rounded-none p-3 flex items-center justify-center mx-auto shadow-2xl">
              <img src="/logo.svg" alt="HB Studio Crown Logo" className="w-full h-full object-contain filter invert" />
            </div>

            <div className="space-y-2">
              <span className="text-xs font-mono text-neutral-500 tracking-widest uppercase">
                BOOKING REFERENCE: {bookingRef}
              </span>
              <h3 className="text-3xl font-syne font-bold text-black uppercase">
                Appointment Confirmed
              </h3>
              <p className="text-xs text-neutral-600 max-w-md mx-auto">
                A confirmation dossier has been dispatched to <span className="text-black font-semibold">{clientInfo.email}</span>. Your hair/beauty expert will prepare your session.
              </p>
            </div>

            <div className="border border-neutral-200 bg-neutral-50 p-6 text-left space-y-3 text-xs font-mono">
              <div className="flex justify-between py-1 border-b border-neutral-200 text-neutral-600">
                <span>TREATMENT:</span>
                <span className="text-black font-bold">{selectedService?.title}</span>
              </div>
              <div className="flex justify-between py-1 border-b border-neutral-200 text-neutral-600">
                <span>EXPERT:</span>
                <span className="text-black font-bold">{selectedStylist?.name} ({selectedStylist?.role})</span>
              </div>
              <div className="flex justify-between py-1 border-b border-neutral-200 text-neutral-600">
                <span>DATE & TIME:</span>
                <span className="text-black font-bold">{selectedDate} @ {selectedTime}</span>
              </div>
              <div className="flex justify-between py-1 text-neutral-600">
                <span>LOCATION:</span>
                <span className="text-black font-bold">SULTAN COMPLEX, 2ND FLOOR, BARAMULLA</span>
              </div>
            </div>

            <button
              onClick={onClose}
              className="btn-black w-full py-4 text-xs font-mono font-bold uppercase tracking-widest hover:bg-neutral-800 transition-colors cursor-pointer"
            >
              RETURN TO HBSTUDIO
            </button>
          </div>
        )}

        {/* Footer */}
        <div className="pt-6 border-t border-neutral-200 text-[10px] font-mono text-neutral-500 flex justify-between">
          <span>HBSTUDIO UNISEX SALON // BARAMULLA</span>
          <span>SULTAN COMPLEX 2ND FLOOR</span>
        </div>
      </div>
    </div>
  );
}
