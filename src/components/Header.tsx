import React, { useState, useEffect } from 'react';
import { ShoppingBag, Heart, Search, Menu, X, Sparkles, MessageCircle, Shirt } from 'lucide-react';
import { CategoryType, ListingMode } from '../types';
import { Logo } from './Logo';

interface HeaderProps {
  activeCategory: string;
  onSelectCategory: (cat: string) => void;
  activeMode: ListingMode;
  onSelectMode: (mode: ListingMode) => void;
  searchQuery: string;
  onSearchChange: (q: string) => void;
  cartCount: number;
  wishlistCount: number;
  onOpenCart: () => void;
  onOpenWishlist: () => void;
  onOpenLendModal: () => void;
  onOpenHowItWorks: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  activeCategory,
  onSelectCategory,
  activeMode,
  onSelectMode,
  searchQuery,
  onSearchChange,
  cartCount,
  wishlistCount,
  onOpenCart,
  onOpenWishlist,
  onOpenLendModal,
  onOpenHowItWorks
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchOpenMobile, setSearchOpenMobile] = useState(false);
  const [isVisible, setIsVisible] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);

  const categories: CategoryType[] = [
    'Bridal Wear',
    'Party Wear',
    'Formal & Semi-Formals'
  ];

  // Auto-hide header when scrolling down, show when scrolling up
  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;

      // Always show near the top of the page (first 80px)
      if (currentScrollY < 80) {
        setIsVisible(true);
      } else if (mobileMenuOpen || searchOpenMobile) {
        // Keep visible if mobile drawer or search is active
        setIsVisible(true);
      } else if (currentScrollY > lastScrollY && currentScrollY - lastScrollY > 8) {
        // Scrolling down -> hide header
        setIsVisible(false);
      } else if (lastScrollY - currentScrollY > 8) {
        // Scrolling up -> show header
        setIsVisible(true);
      }

      setLastScrollY(currentScrollY);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [lastScrollY, mobileMenuOpen, searchOpenMobile]);

  const handleWhatsAppInquiry = () => {
    const text = encodeURIComponent(
      "🌸 Welcome to Wear & Share 🌸\nHi! I'm browsing your website and would like to inquire about available outfits for Rent/Buy. 💫"
    );
    window.open(`https://wa.me/923001234567?text=${text}`, '_blank');
  };

  return (
    <header className={`sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-100 shadow-xs transition-transform duration-300 ease-in-out ${
      isVisible ? 'translate-y-0' : '-translate-y-full'
    }`}>
      {/* Top Announcement Bar */}
      <div className="bg-slate-900 text-white text-xs py-2 px-4 text-center tracking-wide font-medium flex items-center justify-center gap-2">
        <Sparkles className="w-3.5 h-3.5 text-amber-300 animate-pulse shrink-0" />
        <span className="truncate">Welcome to <strong>MH Wear & Share</strong> — Luxury Outfits for <strong>Sale & Rent</strong></span>
        <button 
          onClick={onOpenHowItWorks}
          className="hidden sm:inline-block ml-2 underline text-slate-300 hover:text-white cursor-pointer transition-colors whitespace-nowrap"
        >
          How Renting Works →
        </button>
      </div>

      {/* Main Navigation Bar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-20 gap-2 sm:gap-4">
          
          {/* Mobile Hamburger Button */}
          <div className="flex items-center lg:hidden shrink-0">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-md text-slate-700 hover:text-slate-900 hover:bg-slate-100 focus:outline-none"
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

          {/* Logo */}
          <div className="flex items-center shrink-0">
            <a href="#" className="inline-block group">
              <Logo size="md" />
            </a>
          </div>

          {/* Desktop Category Nav */}
          <nav className="hidden lg:flex items-center space-x-6 shrink-0">
            <button
              onClick={() => onSelectCategory('All')}
              className={`text-xs uppercase tracking-widest font-semibold transition-colors py-1 border-b-2 whitespace-nowrap ${
                activeCategory === 'All'
                  ? 'border-slate-900 text-slate-900'
                  : 'border-transparent text-slate-500 hover:text-slate-900'
              }`}
            >
              All Outfits
            </button>
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => onSelectCategory(cat)}
                className={`text-xs uppercase tracking-widest font-semibold transition-colors py-1 border-b-2 whitespace-nowrap ${
                  activeCategory === cat
                    ? 'border-slate-900 text-slate-900'
                    : 'border-transparent text-slate-500 hover:text-slate-900'
                }`}
              >
                {cat}
              </button>
            ))}
          </nav>

          {/* Right Action Controls */}
          <div className="flex items-center space-x-2 sm:space-x-3 shrink-0">
            
            {/* Rent vs Buy Pill Toggle */}
            <div className="hidden xl:flex items-center bg-slate-100 p-1 rounded-full border border-slate-200 text-xs shrink-0">
              <button
                onClick={() => onSelectMode('all')}
                className={`px-3 py-1 rounded-full font-medium transition-all ${
                  activeMode === 'all'
                    ? 'bg-slate-900 text-white shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                All
              </button>
              <button
                onClick={() => onSelectMode('rent')}
                className={`px-3 py-1 rounded-full font-medium transition-all ${
                  activeMode === 'rent'
                    ? 'bg-rose-600 text-white shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Rent
              </button>
              <button
                onClick={() => onSelectMode('buy')}
                className={`px-3 py-1 rounded-full font-medium transition-all ${
                  activeMode === 'buy'
                    ? 'bg-slate-900 text-white shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Buy
              </button>
            </div>

            {/* Desktop / Tablet Search Input */}
            <div className="hidden md:relative md:block w-36 lg:w-44 xl:w-52">
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
                placeholder="Search..."
                className="w-full bg-slate-50 text-xs border border-slate-200 rounded-full py-2 pl-8 pr-3 text-slate-800 placeholder-slate-400 focus:outline-none focus:border-slate-900 focus:bg-white transition-all"
              />
              <Search className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-2.5" />
            </div>

            {/* Mobile / Tablet Search Toggle */}
            <button
              onClick={() => setSearchOpenMobile(!searchOpenMobile)}
              className="md:hidden p-2 text-slate-700 hover:text-slate-900 rounded-full hover:bg-slate-100 transition-colors"
              aria-label="Search"
            >
              <Search className="w-5 h-5" />
            </button>

            {/* Wishlist Button */}
            <button
              onClick={onOpenWishlist}
              className="relative p-2 text-slate-700 hover:text-rose-600 rounded-full hover:bg-slate-50 transition-colors"
              aria-label="Wishlist"
            >
              <Heart className="w-5 h-5" />
              {wishlistCount > 0 && (
                <span className="absolute top-0.5 right-0.5 bg-rose-500 text-white text-[10px] w-4 h-4 rounded-full flex items-center justify-center font-bold">
                  {wishlistCount}
                </span>
              )}
            </button>

            {/* Cart Button */}
            <button
              onClick={onOpenCart}
              className="relative p-2 bg-slate-900 text-white hover:bg-slate-800 rounded-full transition-all flex items-center gap-1.5 px-3.5 py-1.5 shadow-xs"
              aria-label="Shopping Cart"
            >
              <ShoppingBag className="w-4 h-4 text-amber-200" />
              <span className="text-xs font-semibold">{cartCount}</span>
            </button>

            {/* Lend Outfit Button */}
            <button
              onClick={onOpenLendModal}
              className="hidden 2xl:flex items-center gap-1.5 text-xs font-medium text-slate-900 border border-slate-300 bg-slate-50 hover:bg-slate-100 px-3.5 py-1.5 rounded-full transition-colors whitespace-nowrap"
            >
              <Shirt className="w-3.5 h-3.5 text-slate-700" />
              <span>Lend Outfit</span>
            </button>
          </div>
        </div>

        {/* Mobile / Tablet Expandable Search Row */}
        {searchOpenMobile && (
          <div className="md:hidden pb-3 pt-1 border-t border-slate-100">
            <div className="relative">
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
                placeholder="Search Bridal, Party Wear, Formals..."
                className="w-full bg-slate-50 text-xs border border-slate-200 rounded-lg py-2 pl-9 pr-3 text-slate-900 focus:outline-none focus:border-slate-900"
                autoFocus
              />
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
            </div>
          </div>
        )}

        {/* Mobile / Tablet Responsive Menu Drawer */}
        {mobileMenuOpen && (
          <div className="lg:hidden py-4 border-t border-slate-100 space-y-4">
            
            {/* Rent vs Buy Pill Toggle Mobile */}
            <div className="flex items-center justify-center bg-slate-100 p-1 rounded-lg border border-slate-200 text-xs mb-3">
              <button
                onClick={() => { onSelectMode('all'); setMobileMenuOpen(false); }}
                className={`flex-1 py-1.5 font-medium rounded-md text-center ${
                  activeMode === 'all' ? 'bg-slate-900 text-white shadow-xs' : 'text-slate-700'
                }`}
              >
                All Outfits
              </button>
              <button
                onClick={() => { onSelectMode('rent'); setMobileMenuOpen(false); }}
                className={`flex-1 py-1.5 font-medium rounded-md text-center ${
                  activeMode === 'rent' ? 'bg-rose-600 text-white shadow-xs' : 'text-slate-700'
                }`}
              >
                Rent
              </button>
              <button
                onClick={() => { onSelectMode('buy'); setMobileMenuOpen(false); }}
                className={`flex-1 py-1.5 font-medium rounded-md text-center ${
                  activeMode === 'buy' ? 'bg-slate-900 text-white shadow-xs' : 'text-slate-700'
                }`}
              >
                Buy
              </button>
            </div>

            <div className="flex flex-col space-y-1">
              <button
                onClick={() => { onSelectCategory('All'); setMobileMenuOpen(false); }}
                className={`text-left px-3 py-2 rounded-md text-sm font-medium ${
                  activeCategory === 'All' ? 'bg-slate-100 text-slate-900 font-bold' : 'text-slate-700'
                }`}
              >
                All Outfits
              </button>
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => { onSelectCategory(cat); setMobileMenuOpen(false); }}
                  className={`text-left px-3 py-2 rounded-md text-sm font-medium ${
                    activeCategory === cat ? 'bg-slate-100 text-slate-900 font-bold' : 'text-slate-700'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            <div className="pt-2 border-t border-slate-100 space-y-2">
              <button
                onClick={() => { onOpenLendModal(); setMobileMenuOpen(false); }}
                className="w-full flex items-center justify-center gap-2 py-2 px-4 rounded-lg bg-slate-100 text-slate-900 font-medium text-xs border border-slate-200"
              >
                <Shirt className="w-4 h-4 text-slate-700" />
                <span>Rent Out Your Closet (Lend Outfit)</span>
              </button>

              <button
                onClick={() => { handleWhatsAppInquiry(); setMobileMenuOpen(false); }}
                className="w-full flex items-center justify-center gap-2 py-2 px-4 rounded-lg bg-emerald-600 text-white font-medium text-xs hover:bg-emerald-700 transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Quick WhatsApp Order & Inquiry</span>
              </button>
            </div>
          </div>
        )}
      </div>
    </header>
  );
};
