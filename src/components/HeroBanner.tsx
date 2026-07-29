import React from 'react';
import { Sparkles, ArrowRight, ShieldCheck, Truck, RefreshCw, Calendar } from 'lucide-react';
import { ListingMode } from '../types';

interface HeroBannerProps {
  onExplore: (mode?: ListingMode, category?: string) => void;
  onOpenHowItWorks: () => void;
}

export const HeroBanner: React.FC<HeroBannerProps> = ({ onExplore, onOpenHowItWorks }) => {
  return (
    <div className="relative bg-slate-900 text-white overflow-hidden">
      {/* Dark Overlay & Pattern Grid */}
      <div className="absolute inset-0 bg-gradient-to-b from-slate-950/70 via-slate-900/90 to-slate-900 z-10" />
      
      {/* Background Hero Image */}
      <div className="absolute inset-0 opacity-30 mix-blend-luminosity">
        <img
          src="/src/assets/images/bridal_wear_hero_1785321030512.jpg"
          alt="Pakistani Couture Wear & Share"
          className="w-full h-full object-cover object-center scale-105 transform transition-transform duration-10000"
          referrerPolicy="no-referrer"
        />
      </div>

      <div className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-28 lg:py-36 flex flex-col items-center text-center">
        
        {/* Editorial Sub-badge */}
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 border border-white/20 text-slate-200 text-xs font-medium uppercase tracking-widest backdrop-blur-md mb-6">
          <Sparkles className="w-3.5 h-3.5 text-amber-300" />
          <span>Designer Fashion Rental & Sales</span>
        </div>

        {/* Main Headline */}
        <h1 className="font-serif text-3xl sm:text-5xl lg:text-6xl font-extrabold text-white tracking-tight max-w-4xl leading-tight sm:leading-none">
          Wear the <span className="italic font-normal text-amber-200">Extraordinary</span>, <br className="hidden sm:block" />
          Without the Full Price Tag.
        </h1>

        {/* Intro Bio */}
        <p className="mt-6 text-sm sm:text-base lg:text-lg text-slate-300 max-w-2xl font-light leading-relaxed">
          Welcome to <strong className="font-semibold text-white">MH Wear & Share</strong> — luxury couture meets modern convenience. 
          Explore hand-embroidered <strong>Bridal Wear</strong>, <strong>Party Wear</strong>, and <strong>Formals</strong> available for both <strong>Rent & Sale</strong>.
        </p>

        {/* Action Buttons */}
        <div className="mt-8 flex flex-col sm:flex-row items-center gap-3 w-full sm:w-auto">
          <button
            onClick={() => onExplore('rent')}
            className="w-full sm:w-auto px-8 py-3.5 rounded-full bg-white text-slate-900 hover:bg-slate-100 font-semibold text-xs tracking-wider uppercase transition-all transform hover:-translate-y-0.5 shadow-xl flex items-center justify-center gap-2 group cursor-pointer"
          >
            <span>Rent Luxury Outfits</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform text-slate-900" />
          </button>

          <button
            onClick={() => onExplore('buy')}
            className="w-full sm:w-auto px-8 py-3.5 rounded-full bg-slate-800 hover:bg-slate-700 border border-slate-700 text-white font-semibold text-xs tracking-wider uppercase transition-all cursor-pointer"
          >
            Shop To Buy
          </button>

          <button
            onClick={onOpenHowItWorks}
            className="w-full sm:w-auto px-6 py-3.5 text-xs text-slate-400 hover:text-white underline tracking-wider uppercase transition-colors"
          >
            How Renting Works
          </button>
        </div>

        {/* Trust Badges */}
        <div className="mt-14 pt-8 border-t border-slate-800 grid grid-cols-2 sm:grid-cols-4 gap-6 w-full max-w-4xl text-slate-400 text-xs">
          <div className="flex items-center justify-center gap-2">
            <ShieldCheck className="w-4 h-4 text-amber-300 shrink-0" />
            <span>Dry Cleaned & Sanitized</span>
          </div>
          <div className="flex items-center justify-center gap-2">
            <Truck className="w-4 h-4 text-amber-300 shrink-0" />
            <span>Doorstep Express Delivery</span>
          </div>
          <div className="flex items-center justify-center gap-2">
            <Calendar className="w-4 h-4 text-amber-300 shrink-0" />
            <span>3, 5 & 7 Day Rentals</span>
          </div>
          <div className="flex items-center justify-center gap-2">
            <RefreshCw className="w-4 h-4 text-amber-300 shrink-0" />
            <span>100% Refundable Deposit</span>
          </div>
        </div>

      </div>
    </div>
  );
};
