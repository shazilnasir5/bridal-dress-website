import React, { useState } from 'react';
import { MessageCircle, X, Sparkles } from 'lucide-react';

export const WhatsAppFloat: React.FC = () => {
  const [showTooltip, setShowTooltip] = useState(true);

  const handleWhatsAppClick = () => {
    const text = encodeURIComponent(
      "🌸 Welcome to Wear & Share 🌸\nHi! I came from your website and would like to inquire about renting or buying outfits! 💫"
    );
    window.open(`https://wa.me/923001234567?text=${text}`, '_blank');
  };

  return (
    <div className="fixed bottom-6 right-6 z-40 flex flex-col items-end gap-2">
      
      {/* Bio Tooltip Popup */}
      {showTooltip && (
        <div className="bg-white p-3 rounded-2xl shadow-xl border border-amber-200 max-w-xs text-xs space-y-1.5 relative animate-bounce-short">
          <button
            onClick={() => setShowTooltip(false)}
            className="absolute top-2 right-2 text-stone-400 hover:text-stone-600"
            aria-label="Dismiss message"
          >
            <X className="w-3.5 h-3.5" />
          </button>
          
          <div className="flex items-center gap-1.5 text-amber-900 font-bold text-[11px]">
            <Sparkles className="w-3.5 h-3.5 text-amber-700" />
            <span>Wear & Share Concierge</span>
          </div>

          <p className="text-[11px] text-stone-700 leading-snug">
            Need help selecting size, rental dates, or custom bridal fitting? Chat with our team! 💌
          </p>
        </div>
      )}

      {/* Main WhatsApp Button */}
      <button
        onClick={handleWhatsAppClick}
        className="bg-emerald-600 hover:bg-emerald-700 text-white p-3.5 rounded-full shadow-2xl flex items-center justify-center transition-transform hover:scale-110 cursor-pointer group"
        aria-label="Chat on WhatsApp"
      >
        <MessageCircle className="w-6 h-6 fill-current stroke-none" />
        <span className="max-w-0 overflow-hidden group-hover:max-w-xs transition-all duration-300 whitespace-nowrap text-xs font-bold pl-0 group-hover:pl-2">
          Chat on WhatsApp
        </span>
      </button>

    </div>
  );
};
