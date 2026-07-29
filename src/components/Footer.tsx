import React from 'react';
import { Instagram, Phone, Mail, MapPin } from 'lucide-react';
import { Logo } from './Logo';

interface FooterProps {
  onSelectCategory: (cat: string) => void;
  onOpenHowItWorks: () => void;
  onOpenLendModal: () => void;
  onOpenSizeGuide: () => void;
}

export const Footer: React.FC<FooterProps> = ({
  onSelectCategory,
  onOpenHowItWorks,
  onOpenLendModal,
  onOpenSizeGuide
}) => {
  return (
    <footer className="bg-slate-900 text-slate-300 border-t border-slate-800 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          
          {/* Col 1: Brand Intro */}
          <div className="space-y-4 md:col-span-1">
            <Logo size="lg" lightMode />

            <p className="text-xs text-slate-400 leading-relaxed pt-2">
              Welcome to <strong>MH Wear & Share</strong> — your premier destination for luxury <strong>Bridal Wear</strong>, <strong>Party Wear</strong>, and <strong>Formals</strong> available for both <strong>Sale & Rent</strong>.
            </p>

            <div className="flex items-center space-x-3 text-slate-300 pt-1">
              <a
                href="https://www.instagram.com/wear_share.pk"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 bg-slate-800 hover:bg-slate-700 rounded-full transition-colors text-white"
                aria-label="Instagram"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <span className="text-xs text-slate-300 font-medium">@wear_share.pk</span>
            </div>
          </div>

          {/* Col 2: Categories */}
          <div className="space-y-3">
            <h4 className="font-serif text-sm font-bold text-white uppercase tracking-wider">
              Collections
            </h4>
            <ul className="space-y-2 text-xs text-slate-400">
              <li>
                <button
                  onClick={() => onSelectCategory('Bridal Wear')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Bridal Wear (Barat & Valima)
                </button>
              </li>
              <li>
                <button
                  onClick={() => onSelectCategory('Party Wear')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Party Wear (Velvet & Silk Maxis)
                </button>
              </li>
              <li>
                <button
                  onClick={() => onSelectCategory('Formal & Semi-Formals')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Formal & Semi-Formals
                </button>
              </li>
              <li>
                <button
                  onClick={() => onSelectCategory('All')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  All Rental & Sale Outfits
                </button>
              </li>
            </ul>
          </div>

          {/* Col 3: Services & Guides */}
          <div className="space-y-3">
            <h4 className="font-serif text-sm font-bold text-white uppercase tracking-wider">
              Customer Concierge
            </h4>
            <ul className="space-y-2 text-xs text-slate-400">
              <li>
                <button
                  onClick={onOpenHowItWorks}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  How Renting Works
                </button>
              </li>
              <li>
                <button
                  onClick={onOpenLendModal}
                  className="hover:text-white transition-colors cursor-pointer text-amber-300 font-medium"
                >
                  Lend Your Closet (Rent Out Dress)
                </button>
              </li>
              <li>
                <button
                  onClick={onOpenSizeGuide}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Size Chart & Measurement Guide
                </button>
              </li>
              <li>
                <span className="text-slate-400">
                  100% Refundable Security Deposit Policy
                </span>
              </li>
            </ul>
          </div>

          {/* Col 4: Contact info */}
          <div className="space-y-3">
            <h4 className="font-serif text-sm font-bold text-white uppercase tracking-wider">
              Studio & Inquiries
            </h4>
            <div className="space-y-2 text-xs text-slate-400">
              <p className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-slate-400 shrink-0" />
                <span>WhatsApp: +92 300 1234567</span>
              </p>
              <p className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-slate-400 shrink-0" />
                <span>inquiry@wearshare.pk</span>
              </p>
              <p className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-slate-400 shrink-0 mt-0.5" />
                <span>Studios in Karachi (Clifton) & Lahore (Gulberg III), Pakistan.</span>
              </p>
            </div>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-slate-800 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500 gap-4">
          <p>© {new Date().getFullYear()} MH Wear & Share (wear_share.pk). All rights reserved.</p>
          <div className="flex items-center space-x-4 text-[11px]">
            <span>Cash on Delivery</span>
            <span>•</span>
            <span>Bank Transfer</span>
            <span>•</span>
            <span>Visa & Mastercard</span>
          </div>
        </div>

      </div>
    </footer>
  );
};
