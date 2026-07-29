import React from 'react';
import { Outfit } from '../types';
import { ProductCard } from './ProductCard';
import { Sparkles, RefreshCw } from 'lucide-react';

interface ProductGridProps {
  outfits: Outfit[];
  wishlistIds: string[];
  onToggleWishlist: (outfit: Outfit) => void;
  onSelectOutfit: (outfit: Outfit) => void;
  onResetFilters: () => void;
}

export const ProductGrid: React.FC<ProductGridProps> = ({
  outfits,
  wishlistIds,
  onToggleWishlist,
  onSelectOutfit,
  onResetFilters
}) => {
  if (outfits.length === 0) {
    return (
      <div className="py-20 px-4 text-center max-w-md mx-auto">
        <div className="w-16 h-16 bg-amber-50 text-amber-800 rounded-full flex items-center justify-center mx-auto mb-4 border border-amber-200">
          <Sparkles className="w-8 h-8" />
        </div>
        <h3 className="font-serif text-xl font-bold text-stone-900 mb-2">No Outfits Found</h3>
        <p className="text-stone-600 text-xs mb-6 leading-relaxed">
          We couldn't find any outfits matching your selected filters or search terms. Try clearing your filters or changing your size/category search.
        </p>
        <button
          onClick={onResetFilters}
          className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-amber-950 text-amber-100 text-xs font-semibold hover:bg-rose-950 transition-colors cursor-pointer"
        >
          <RefreshCw className="w-4 h-4" />
          <span>Reset All Filters</span>
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {outfits.map((outfit) => (
          <ProductCard
            key={outfit.id}
            outfit={outfit}
            isWishlisted={wishlistIds.includes(outfit.id)}
            onToggleWishlist={onToggleWishlist}
            onSelectOutfit={onSelectOutfit}
          />
        ))}
      </div>
    </div>
  );
};
