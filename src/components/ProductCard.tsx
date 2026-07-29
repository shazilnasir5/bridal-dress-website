import React from 'react';
import { Heart, Star, Calendar, Tag, Eye } from 'lucide-react';
import { Outfit } from '../types';

interface ProductCardProps {
  outfit: Outfit;
  isWishlisted: boolean;
  onToggleWishlist: (outfit: Outfit) => void;
  onSelectOutfit: (outfit: Outfit) => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({
  outfit,
  isWishlisted,
  onToggleWishlist,
  onSelectOutfit
}) => {
  const formatPKR = (num: number) => {
    return 'PKR ' + num.toLocaleString('en-PK');
  };

  return (
    <div className="group bg-white rounded-md border border-slate-100 overflow-hidden shadow-xs hover:shadow-lg transition-all duration-300 flex flex-col h-full">
      
      {/* Image & Overlay Badges */}
      <div className="relative aspect-3/4 overflow-hidden bg-slate-100 cursor-pointer" onClick={() => onSelectOutfit(outfit)}>
        <img
          src={outfit.image}
          alt={outfit.title}
          className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-700"
          referrerPolicy="no-referrer"
        />

        {/* Top Badges */}
        <div className="absolute top-3 left-3 right-3 flex items-center justify-between pointer-events-none">
          
          <div className="flex flex-col gap-1">
            {outfit.availableForRent && (
              <span className="bg-white/90 text-slate-900 text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-sm backdrop-blur-md shadow-xs border border-slate-100">
                For Rent
              </span>
            )}
            {outfit.availableForBuy && (
              <span className="bg-slate-900/90 text-white text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-sm backdrop-blur-md shadow-xs">
                For Sale
              </span>
            )}
          </div>

          {/* Condition Tag */}
          <span className="bg-slate-900/80 text-white text-[10px] font-semibold px-2 py-0.5 rounded-sm backdrop-blur-xs shadow-xs">
            {outfit.details.condition}
          </span>
        </div>

        {/* Wishlist Button */}
        <button
          onClick={(e) => {
            e.stopPropagation();
            onToggleWishlist(outfit);
          }}
          className={`absolute bottom-3 right-3 p-2.5 rounded-full shadow-md backdrop-blur-md transition-all cursor-pointer ${
            isWishlisted
              ? 'bg-rose-600 text-white hover:bg-rose-700'
              : 'bg-white/90 text-slate-700 hover:text-rose-600 hover:bg-white'
          }`}
          aria-label="Add to wishlist"
        >
          <Heart className={`w-4 h-4 ${isWishlisted ? 'fill-current' : ''}`} />
        </button>

        {/* Quick View Hover Overlay */}
        <div className="absolute inset-x-0 bottom-0 p-3 bg-white/95 backdrop-blur-md border-t border-slate-100 translate-y-full group-hover:translate-y-0 transition-transform duration-300 flex items-center justify-center">
          <button
            onClick={() => onSelectOutfit(outfit)}
            className="w-full bg-slate-900 text-white font-medium text-xs py-2 px-4 rounded-sm hover:bg-slate-800 transition-all flex items-center justify-center gap-1.5"
          >
            <Eye className="w-3.5 h-3.5 text-amber-300" />
            <span>Quick View & Reserve</span>
          </button>
        </div>
      </div>

      {/* Product Content Details */}
      <div className="p-4 flex-1 flex flex-col justify-between space-y-3">
        
        <div>
          {/* Category & Rating */}
          <div className="flex items-center justify-between text-xs text-slate-500 mb-1">
            <span className="uppercase tracking-widest font-bold text-[10px] text-slate-400">
              {outfit.category}
            </span>
            <div className="flex items-center gap-1 text-slate-700 font-medium">
              <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
              <span>{outfit.rating} ({outfit.reviewsCount})</span>
            </div>
          </div>

          {/* Title */}
          <h3 
            onClick={() => onSelectOutfit(outfit)}
            className="font-serif text-sm font-bold text-slate-900 line-clamp-2 hover:text-rose-900 transition-colors cursor-pointer"
          >
            {outfit.title}
          </h3>

          {/* Fabrics & Work summary */}
          <p className="text-xs text-slate-500 mt-1 line-clamp-1">
            {outfit.details.fabric} • {outfit.details.workType}
          </p>
        </div>

        {/* Pricing Box */}
        <div className="pt-2 border-t border-slate-100 space-y-1">
          
          {/* Original Retail Value */}
          <div className="text-[11px] text-slate-400 flex items-center justify-between">
            <span>Original Retail Value:</span>
            <span className="line-through">{formatPKR(outfit.details.retailPrice)}</span>
          </div>

          {/* Rental Starting Price */}
          {outfit.availableForRent && (
            <div className="flex items-baseline justify-between text-slate-900 font-medium">
              <span className="text-xs flex items-center gap-1 text-slate-500">
                <Calendar className="w-3 h-3 text-slate-600" />
                Rent (3 Days):
              </span>
              <span className="font-bold text-sm text-slate-900">
                {formatPKR(outfit.details.rentPrices['3_days'])}
              </span>
            </div>
          )}

          {/* Buy Price */}
          {outfit.availableForBuy && outfit.details.buyPrice && (
            <div className="flex items-baseline justify-between text-slate-700">
              <span className="text-xs flex items-center gap-1 text-slate-500">
                <Tag className="w-3 h-3 text-slate-600" />
                Buy Price:
              </span>
              <span className="font-semibold text-xs text-slate-900">
                {formatPKR(outfit.details.buyPrice)}
              </span>
            </div>
          )}
        </div>

        {/* Available Sizes bar */}
        <div className="flex items-center gap-1 text-[10px] text-slate-500 pt-1">
          <span className="font-medium text-slate-500">Sizes:</span>
          {outfit.availableSizes.map((s) => (
            <span key={s} className="px-1.5 py-0.5 bg-slate-100 rounded-sm text-slate-700">
              {s}
            </span>
          ))}
        </div>

        {/* Select Outfit CTA */}
        <button
          onClick={() => onSelectOutfit(outfit)}
          className="w-full mt-2 py-2.5 px-3 rounded-md bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold tracking-wider uppercase transition-colors shadow-xs flex items-center justify-center gap-1.5 cursor-pointer"
        >
          <span>Reserve / Buy Now</span>
        </button>

      </div>
    </div>
  );
};
