import React, { useState, useMemo } from 'react';
import { Header } from './components/Header';
import { HeroBanner } from './components/HeroBanner';
import { CategoryFilter } from './components/CategoryFilter';
import { ProductGrid } from './components/ProductGrid';
import { ProductDetailModal } from './components/ProductDetailModal';
import { CartDrawer } from './components/CartDrawer';
import { CheckoutModal } from './components/CheckoutModal';
import { HowItWorks } from './components/HowItWorks';
import { LendOutfitModal } from './components/LendOutfitModal';
import { SizeGuideModal } from './components/SizeGuideModal';
import { Testimonials } from './components/Testimonials';
import { WhatsAppFloat } from './components/WhatsAppFloat';
import { Footer } from './components/Footer';

import { OUTFITS_DATA } from './data/outfits';
import { Outfit, FilterState, CartItem, ListingMode, OutfitSize, RentalDuration, CustomMeasurements } from './types';
import { Heart, X, Sparkles, ArrowRight } from 'lucide-react';

export default function App() {
  // Search and Filters
  const [filters, setFilters] = useState<FilterState>({
    search: '',
    category: 'All',
    mode: 'all',
    size: 'All',
    priceMax: 500000,
    color: 'All',
    sortBy: 'featured'
  });

  // User Wishlist & Cart State
  const [wishlistIds, setWishlistIds] = useState<string[]>(['outfit-1', 'outfit-2']);
  const [cartItems, setCartItems] = useState<CartItem[]>([
    {
      id: 'cart-init-1',
      outfit: OUTFITS_DATA[1],
      selectedMode: 'rent',
      selectedSize: 'M',
      rentalDuration: '3_days',
      rentalStartDate: '2026-08-05',
      rentalEndDate: '2026-08-08',
      itemPrice: OUTFITS_DATA[1].details.rentPrices['3_days'],
      securityDeposit: OUTFITS_DATA[1].details.securityDeposit,
      quantity: 1
    }
  ]);

  // Modal Control States
  const [selectedOutfit, setSelectedOutfit] = useState<Outfit | null>(null);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [isHowItWorksOpen, setIsHowItWorksOpen] = useState(false);
  const [isLendModalOpen, setIsLendModalOpen] = useState(false);
  const [isSizeGuideOpen, setIsSizeGuideOpen] = useState(false);
  const [isWishlistModalOpen, setIsWishlistModalOpen] = useState(false);

  // Filter & Search Logic
  const filteredOutfits = useMemo(() => {
    return OUTFITS_DATA.filter((item) => {
      // Category match
      if (filters.category !== 'All' && item.category !== filters.category) {
        return false;
      }
      // Mode match (Rent vs Buy)
      if (filters.mode === 'rent' && !item.availableForRent) return false;
      if (filters.mode === 'buy' && !item.availableForBuy) return false;

      // Size match
      if (filters.size !== 'All' && !item.availableSizes.includes(filters.size as OutfitSize) && !item.availableSizes.includes('Custom')) {
        return false;
      }

      // Search match
      if (filters.search.trim()) {
        const q = filters.search.toLowerCase();
        const titleMatch = item.title.toLowerCase().includes(q);
        const descMatch = item.description.toLowerCase().includes(q);
        const catMatch = item.category.toLowerCase().includes(q);
        const fabricMatch = item.details.fabric.toLowerCase().includes(q);
        if (!titleMatch && !descMatch && !catMatch && !fabricMatch) return false;
      }

      return true;
    }).sort((a, b) => {
      if (filters.sortBy === 'price_low_high') {
        return (a.details.rentPrices['3_days'] || a.details.retailPrice) - (b.details.rentPrices['3_days'] || b.details.retailPrice);
      }
      if (filters.sortBy === 'price_high_low') {
        return (b.details.rentPrices['3_days'] || b.details.retailPrice) - (a.details.rentPrices['3_days'] || a.details.retailPrice);
      }
      if (filters.sortBy === 'rating') {
        return b.rating - a.rating;
      }
      return (b.isFeatured ? 1 : 0) - (a.isFeatured ? 1 : 0);
    });
  }, [filters]);

  // Handlers
  const handleToggleWishlist = (outfit: Outfit) => {
    setWishlistIds((prev) =>
      prev.includes(outfit.id) ? prev.filter((id) => id !== outfit.id) : [...prev, outfit.id]
    );
  };

  const handleAddToCart = (
    outfit: Outfit,
    mode: 'rent' | 'buy',
    size: OutfitSize,
    duration?: RentalDuration,
    startDate?: string,
    endDate?: string,
    customMeasurements?: CustomMeasurements
  ) => {
    const itemPrice = mode === 'rent'
      ? outfit.details.rentPrices[duration || '3_days']
      : outfit.details.buyPrice || outfit.details.retailPrice;

    const newItem: CartItem = {
      id: `cart-${Date.now()}-${Math.random().toString(36).substr(2, 4)}`,
      outfit,
      selectedMode: mode,
      selectedSize: size,
      rentalDuration: duration,
      rentalStartDate: startDate,
      rentalEndDate: endDate,
      customMeasurements,
      itemPrice,
      securityDeposit: mode === 'rent' ? outfit.details.securityDeposit : 0,
      quantity: 1
    };

    setCartItems((prev) => [...prev, newItem]);
    setSelectedOutfit(null);
    setIsCartOpen(true);
  };

  const handleUpdateCartQty = (id: string, newQty: number) => {
    if (newQty <= 0) {
      setCartItems((prev) => prev.filter((item) => item.id !== id));
    } else {
      setCartItems((prev) =>
        prev.map((item) => (item.id === id ? { ...item, quantity: newQty } : item))
      );
    }
  };

  const handleRemoveCartItem = (id: string) => {
    setCartItems((prev) => prev.filter((item) => item.id !== id));
  };

  const handleFilterChange = (newFilters: Partial<FilterState>) => {
    setFilters((prev) => ({ ...prev, ...newFilters }));
  };

  const handleResetFilters = () => {
    setFilters({
      search: '',
      category: 'All',
      mode: 'all',
      size: 'All',
      priceMax: 500000,
      color: 'All',
      sortBy: 'featured'
    });
  };

  const wishlistedOutfits = OUTFITS_DATA.filter((o) => wishlistIds.includes(o.id));

  return (
    <div className="min-h-screen bg-[#FAF9F6] font-sans text-slate-900 flex flex-col selection:bg-slate-900 selection:text-white">
      
      {/* Sticky Top Header */}
      <Header
        activeCategory={filters.category}
        onSelectCategory={(cat) => handleFilterChange({ category: cat })}
        activeMode={filters.mode}
        onSelectMode={(m) => handleFilterChange({ mode: m })}
        searchQuery={filters.search}
        onSearchChange={(q) => handleFilterChange({ search: q })}
        cartCount={cartItems.reduce((sum, item) => sum + item.quantity, 0)}
        wishlistCount={wishlistIds.length}
        onOpenCart={() => setIsCartOpen(true)}
        onOpenWishlist={() => setIsWishlistModalOpen(true)}
        onOpenLendModal={() => setIsLendModalOpen(true)}
        onOpenHowItWorks={() => setIsHowItWorksOpen(true)}
      />

      {/* Hero Banner Section */}
      <HeroBanner
        onExplore={(mode, category) => {
          if (mode) handleFilterChange({ mode });
          if (category) handleFilterChange({ category });
          const gridEl = document.getElementById('outfits-grid-section');
          gridEl?.scrollIntoView({ behavior: 'smooth' });
        }}
        onOpenHowItWorks={() => setIsHowItWorksOpen(true)}
      />

      {/* Main Shop Section */}
      <main id="outfits-grid-section" className="flex-1">
        
        {/* Category & Filter Navigation Bar */}
        <CategoryFilter
          filters={filters}
          onFilterChange={handleFilterChange}
          totalResults={filteredOutfits.length}
        />

        {/* Product Cards Grid */}
        <ProductGrid
          outfits={filteredOutfits}
          wishlistIds={wishlistIds}
          onToggleWishlist={handleToggleWishlist}
          onSelectOutfit={(outfit) => setSelectedOutfit(outfit)}
          onResetFilters={handleResetFilters}
        />

        {/* How Renting Works Interactive Section */}
        <HowItWorks />

        {/* Real Client Testimonials & Instagram Feed */}
        <Testimonials />

      </main>

      {/* Footer */}
      <Footer
        onSelectCategory={(cat) => {
          handleFilterChange({ category: cat });
          document.getElementById('outfits-grid-section')?.scrollIntoView({ behavior: 'smooth' });
        }}
        onOpenHowItWorks={() => setIsHowItWorksOpen(true)}
        onOpenLendModal={() => setIsLendModalOpen(true)}
        onOpenSizeGuide={() => setIsSizeGuideOpen(true)}
      />

      {/* Floating Action WhatsApp Help */}
      <WhatsAppFloat />

      {/* Modals & Slide-overs */}
      
      {/* Product Detail & Rental Booking Modal */}
      <ProductDetailModal
        outfit={selectedOutfit}
        onClose={() => setSelectedOutfit(null)}
        onAddToCart={handleAddToCart}
        isWishlisted={selectedOutfit ? wishlistIds.includes(selectedOutfit.id) : false}
        onToggleWishlist={handleToggleWishlist}
        onOpenSizeGuide={() => setIsSizeGuideOpen(true)}
      />

      {/* Shopping Cart Drawer */}
      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cartItems={cartItems}
        onUpdateQuantity={handleUpdateCartQty}
        onRemoveItem={handleRemoveCartItem}
        onProceedToCheckout={() => {
          setIsCartOpen(false);
          setIsCheckoutOpen(true);
        }}
      />

      {/* End to End Checkout Flow Modal */}
      <CheckoutModal
        isOpen={isCheckoutOpen}
        onClose={() => setIsCheckoutOpen(false)}
        cartItems={cartItems}
        onClearCart={() => setCartItems([])}
      />

      {/* How Renting Works Modal */}
      {isHowItWorksOpen && (
        <HowItWorks isModal onClose={() => setIsHowItWorksOpen(false)} />
      )}

      {/* Lend Your Closet Modal */}
      <LendOutfitModal
        isOpen={isLendModalOpen}
        onClose={() => setIsLendModalOpen(false)}
      />

      {/* Size Guide & Measurement Chart Modal */}
      <SizeGuideModal
        isOpen={isSizeGuideOpen}
        onClose={() => setIsSizeGuideOpen(false)}
      />

      {/* Wishlist Drawer/Modal */}
      {isWishlistModalOpen && (
        <div className="fixed inset-0 z-50 overflow-hidden bg-stone-950/60 backdrop-blur-xs flex justify-end">
          <div className="bg-white w-full max-w-md h-full shadow-2xl flex flex-col justify-between border-l border-amber-100">
            <div className="p-4 bg-amber-950 text-amber-100 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Heart className="w-5 h-5 text-rose-400 fill-current" />
                <h2 className="font-serif text-lg font-bold">Saved Wishlist ({wishlistIds.length})</h2>
              </div>
              <button
                onClick={() => setIsWishlistModalOpen(false)}
                className="p-1 rounded-full hover:bg-white/10 text-amber-200"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-4 overflow-y-auto flex-1 space-y-3">
              {wishlistedOutfits.length === 0 ? (
                <div className="py-16 text-center text-stone-500 space-y-2">
                  <Heart className="w-10 h-10 text-stone-300 mx-auto stroke-1" />
                  <p className="font-serif text-base text-stone-800">Your wishlist is empty</p>
                  <p className="text-xs text-stone-500">Click the heart icon on any outfit to save it for later.</p>
                </div>
              ) : (
                wishlistedOutfits.map((outfit) => (
                  <div key={outfit.id} className="p-3 bg-stone-50 rounded-xl border border-stone-200 flex gap-3 items-center">
                    <img src={outfit.image} alt={outfit.title} className="w-16 h-20 object-cover rounded-lg" referrerPolicy="no-referrer" />
                    <div className="flex-1 text-xs">
                      <h4 className="font-serif font-bold text-stone-900 line-clamp-1">{outfit.title}</h4>
                      <p className="text-[10px] text-amber-800 font-semibold">{outfit.category}</p>
                      <div className="font-bold text-rose-950 mt-1">
                        Rent from PKR {outfit.details.rentPrices['3_days'].toLocaleString('en-PK')}
                      </div>
                    </div>
                    <button
                      onClick={() => {
                        setIsWishlistModalOpen(false);
                        setSelectedOutfit(outfit);
                      }}
                      className="px-3 py-1.5 bg-amber-950 text-amber-100 text-[10px] font-bold uppercase rounded-lg hover:bg-rose-950"
                    >
                      View
                    </button>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
