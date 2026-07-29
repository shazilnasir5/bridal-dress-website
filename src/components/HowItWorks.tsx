import React from 'react';
import { Search, Sparkles, Truck, RefreshCw, X } from 'lucide-react';

interface HowItWorksProps {
  onClose?: () => void;
  isModal?: boolean;
}

export const HowItWorks: React.FC<HowItWorksProps> = ({ onClose, isModal }) => {
  const steps = [
    {
      num: '01',
      title: 'Browse & Reserve',
      icon: Search,
      desc: 'Explore designer Bridal, Party Wear, & Formals. Pick your size or enter custom measurements, choose 3, 5, or 7-day rental dates.'
    },
    {
      num: '02',
      title: 'Pristine Delivery',
      icon: Sparkles,
      desc: 'Your outfit arrives professionally dry-cleaned, steamed, and sanitized directly to your doorstep in a garment bag.'
    },
    {
      num: '03',
      title: 'Wear & Shine',
      icon: Truck,
      desc: 'Flaunt the designer piece at your wedding, Barat, Mehndi, or party. Tag @wear_share.pk on Instagram!'
    },
    {
      num: '04',
      title: 'Hassle-Free Return',
      icon: RefreshCw,
      desc: 'No dry-cleaning needed! Pack it back in the reusable bag. Our courier picks it up, and your security deposit is 100% refunded.'
    }
  ];

  const content = (
    <div className="space-y-8 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="text-center space-y-3">
        <span className="text-amber-800 text-xs font-bold uppercase tracking-widest bg-amber-100 px-3 py-1 rounded-full border border-amber-200">
          Seamless & Convenient
        </span>
        <h2 className="font-serif text-2xl sm:text-4xl font-bold text-stone-900">
          How Renting Works at Wear & Share
        </h2>
        <p className="text-xs sm:text-sm text-stone-600 max-w-xl mx-auto">
          Experience luxury fashion at a fraction of the price in 4 simple steps.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {steps.map((step) => {
          const Icon = step.icon;
          return (
            <div
              key={step.num}
              className="bg-stone-50 rounded-2xl p-6 border border-stone-200 relative group hover:border-amber-700 hover:shadow-lg transition-all"
            >
              <div className="text-4xl font-serif font-black text-amber-200/80 group-hover:text-amber-800/30 transition-colors absolute top-4 right-6">
                {step.num}
              </div>

              <div className="w-12 h-12 bg-amber-950 text-amber-100 rounded-xl flex items-center justify-center mb-4 shadow-md group-hover:bg-rose-950 transition-colors">
                <Icon className="w-6 h-6 text-amber-300" />
              </div>

              <h3 className="font-serif text-lg font-bold text-stone-900 mb-2">
                {step.title}
              </h3>

              <p className="text-xs text-stone-600 leading-relaxed">
                {step.desc}
              </p>
            </div>
          );
        })}
      </div>
    </div>
  );

  if (isModal) {
    return (
      <div className="fixed inset-0 z-50 overflow-y-auto bg-stone-950/70 backdrop-blur-xs flex items-center justify-center p-4">
        <div className="bg-white rounded-2xl shadow-2xl overflow-hidden relative max-w-5xl w-full border border-amber-100 p-2 sm:p-6">
          <button
            onClick={onClose}
            className="absolute top-4 right-4 p-2 rounded-full bg-stone-100 hover:bg-stone-200 text-stone-700 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
          {content}
        </div>
      </div>
    );
  }

  return <section className="bg-white border-y border-stone-200">{content}</section>;
};
