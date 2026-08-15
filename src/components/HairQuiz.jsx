import React, { useState } from 'react';
import { Sparkles, CheckCircle2, ArrowRight, RotateCcw, ShieldCheck, Award } from 'lucide-react';
import { QUIZ_QUESTIONS, SERVICES, STYLISTS } from '../data/studioData';

export default function HairQuiz({ onSelectService }) {
  const [step, setStep] = useState(1);
  const [selectedHairType, setSelectedHairType] = useState(null);
  const [selectedGoal, setSelectedGoal] = useState(null);
  const [recommendation, setRecommendation] = useState(null);

  const handleSelectGoal = (goal) => {
    setSelectedGoal(goal);
    const matchedService = SERVICES.find(s => s.id === goal.serviceId) || SERVICES[0];
    const matchedStylist = STYLISTS[0];

    setRecommendation({
      service: matchedService,
      stylist: matchedStylist,
      hairType: selectedHairType?.label
    });
    setStep(3);
  };

  const handleReset = () => {
    setStep(1);
    setSelectedHairType(null);
    setSelectedGoal(null);
    setRecommendation(null);
  };

  return (
    <section id="hair-quiz" className="py-24 px-6 md:px-12 bg-neutral-950 border-b border-neutral-800 relative overflow-hidden">
      {/* Background Champagne Light Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-champagne-glow rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-4xl mx-auto space-y-10 relative z-10">
        {/* Section Header */}
        <div className="text-center space-y-3">
          <div className="inline-flex items-center space-x-2 px-4 py-1.5 bg-neutral-900 border border-champagne rounded-full text-xs font-semibold text-champagne">
            <Sparkles className="w-3.5 h-3.5" />
            <span>PERSONALIZED TREATMENT FINDER</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-syne font-bold text-white tracking-tight">
            Find Your Custom Hair Protocol
          </h2>
          <p className="text-neutral-400 text-sm max-w-xl mx-auto">
            Answer 2 quick questions to receive a tailored structural treatment recommendation from our master artisans.
          </p>
        </div>

        {/* Quiz Container Card */}
        <div className="glass-luxury rounded-3xl p-8 md:p-12 shadow-2xl border border-neutral-800 space-y-8">
          {/* Progress Indicator */}
          {step < 3 && (
            <div className="flex items-center justify-between border-b border-neutral-800 pb-6 text-xs font-semibold text-neutral-400">
              <span className="text-white font-syne">STEP 0{step} OF 02</span>
              <span className="text-champagne">{step === 1 ? 'Hair Texture' : 'Primary Goal'}</span>
            </div>
          )}

          {/* STEP 1: Select Hair Type */}
          {step === 1 && (
            <div className="space-y-6">
              <h3 className="text-xl font-syne font-bold text-white">
                What is your natural hair texture & structure?
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {QUIZ_QUESTIONS.hairTypes.map((ht) => (
                  <button
                    key={ht.id}
                    onClick={() => {
                      setSelectedHairType(ht);
                      setStep(2);
                    }}
                    className={`p-6 rounded-2xl border text-left transition-all cursor-pointer space-y-2 ${
                      selectedHairType?.id === ht.id
                        ? 'bg-champagne text-black border-champagne font-bold shadow-lg'
                        : 'bg-neutral-900/60 border-neutral-800 text-white hover:border-neutral-600 hover:bg-neutral-900'
                    }`}
                  >
                    <span className="text-base font-syne font-bold block">{ht.label}</span>
                    <span className="text-xs text-neutral-400 font-normal block">{ht.desc}</span>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* STEP 2: Select Main Goal */}
          {step === 2 && (
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <h3 className="text-xl font-syne font-bold text-white">
                  What is your primary goal for this session?
                </h3>
                <button
                  onClick={() => setStep(1)}
                  className="text-xs text-neutral-400 hover:text-white flex items-center space-x-1"
                >
                  <span>← Back</span>
                </button>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {QUIZ_QUESTIONS.goals.map((g) => (
                  <button
                    key={g.id}
                    onClick={() => handleSelectGoal(g)}
                    className="p-6 rounded-2xl bg-neutral-900/60 border border-neutral-800 hover:border-neutral-600 hover:bg-neutral-900 text-left transition-all cursor-pointer space-y-2 group"
                  >
                    <span className="text-base font-syne font-bold text-white group-hover:text-champagne block transition-colors">
                      {g.label}
                    </span>
                    <span className="text-xs text-neutral-400 block">Click to calculate custom match →</span>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* STEP 3: Instant Recommendation Output */}
          {step === 3 && recommendation && (
            <div className="space-y-8 text-center">
              <div className="w-16 h-16 bg-champagne text-black rounded-full flex items-center justify-center mx-auto shadow-xl">
                <Sparkles className="w-8 h-8" />
              </div>

              <div className="space-y-2">
                <span className="text-xs font-semibold text-champagne tracking-wider uppercase block">
                  RECOMMENDED TREATMENT PROTOCOL
                </span>
                <h3 className="text-3xl font-syne font-bold text-white">
                  {recommendation.service.title}
                </h3>
                <p className="text-xs text-neutral-400 max-w-md mx-auto">
                  Tailored for your <span className="text-white font-semibold">{recommendation.hairType}</span> to achieve optimal weight distribution and long-lasting shine.
                </p>
              </div>

              {/* Specs Box */}
              <div className="bg-black/60 border border-neutral-800 rounded-2xl p-6 text-left space-y-4 max-w-lg mx-auto text-xs">
                <div className="flex justify-between py-2 border-b border-neutral-800 text-neutral-400">
                  <span>RECOMMENDED SERVICE:</span>
                  <span className="text-white font-bold">{recommendation.service.title}</span>
                </div>
                <div className="flex justify-between py-2 border-b border-neutral-800 text-neutral-400">
                  <span>SESSION DURATION:</span>
                  <span className="text-white font-bold">{recommendation.service.duration}</span>
                </div>
                <div className="flex justify-between py-2 border-b border-neutral-800 text-neutral-400">
                  <span>ESTIMATED INVESTMENT:</span>
                  <span className="text-champagne font-bold text-sm">{recommendation.service.price}</span>
                </div>
                <div className="flex justify-between py-2 text-neutral-400">
                  <span>SUITE ALLOCATION:</span>
                  <span className="text-white font-bold">Soundproof Private Suite Included</span>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row gap-4 justify-center items-center max-w-lg mx-auto">
                <button
                  onClick={() => onSelectService(recommendation.service)}
                  className="btn-champagne w-full sm:w-auto px-8 py-4 rounded-xl text-xs uppercase tracking-wider flex items-center justify-center space-x-2 cursor-pointer shadow-xl"
                >
                  <span>BOOK THIS RECOMMENDED PROTOCOL</span>
                  <ArrowRight className="w-4 h-4" />
                </button>

                <button
                  onClick={handleReset}
                  className="interactive px-5 py-4 border border-neutral-800 text-neutral-400 hover:text-white rounded-xl text-xs font-semibold flex items-center space-x-1 cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>Retake Quiz</span>
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
