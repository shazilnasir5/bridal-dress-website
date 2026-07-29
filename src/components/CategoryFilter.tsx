import React from 'react';
import { Tag } from 'lucide-react';
import { FilterState, CategoryType } from '../types';

interface CategoryFilterProps {
  filters: FilterState;
  onFilterChange: (newFilters: Partial<FilterState>) => void;
  totalResults: number;
}

export const CategoryFilter: React.FC<CategoryFilterProps> = ({
  filters,
  onFilterChange,
  totalResults
}) => {
  const categories: (CategoryType | 'All')[] = [
    'All',
    'Bridal Wear',
    'Party Wear',
    'Formal & Semi-Formals'
  ];

  const sizes = ['All', 'XS', 'S', 'M', 'L', 'XL', 'Custom'];

  return (
    <div className="bg-white border-b border-slate-100 py-5 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto space-y-4">
        
        {/* Top Row: Category Tabs */}
        <div className="flex items-center justify-between flex-wrap gap-4">
          <div className="flex items-center space-x-2 overflow-x-auto pb-1 scrollbar-none">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => onFilterChange({ category: cat })}
                className={`px-4 py-2 rounded-full text-xs font-semibold tracking-wider uppercase transition-all whitespace-nowrap cursor-pointer ${
                  filters.category === cat
                    ? 'bg-slate-900 text-white shadow-xs'
                    : 'bg-slate-50 text-slate-600 hover:bg-slate-100 border border-slate-200'
                }`}
              >
                {cat === 'All' ? 'All Collections' : cat}
              </button>
            ))}
          </div>

          {/* Mode Pill Toggle (Rent vs Buy) */}
          <div className="flex items-center bg-slate-100 p-1 rounded-full border border-slate-200 text-xs">
            <button
              onClick={() => onFilterChange({ mode: 'all' })}
              className={`px-3 py-1.5 rounded-full font-medium transition-all ${
                filters.mode === 'all'
                  ? 'bg-slate-900 text-white shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              All Outfits
            </button>
            <button
              onClick={() => onFilterChange({ mode: 'rent' })}
              className={`px-3 py-1.5 rounded-full font-medium transition-all ${
                filters.mode === 'rent'
                  ? 'bg-rose-600 text-white shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              For Rent
            </button>
            <button
              onClick={() => onFilterChange({ mode: 'buy' })}
              className={`px-3 py-1.5 rounded-full font-medium transition-all ${
                filters.mode === 'buy'
                  ? 'bg-slate-900 text-white shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              For Sale
            </button>
          </div>
        </div>

        {/* Secondary Filter Row: Sizes & Sort */}
        <div className="pt-3 border-t border-slate-100 flex flex-wrap items-center justify-between gap-4 text-xs">
          
          {/* Size Filter Pills */}
          <div className="flex items-center gap-2 overflow-x-auto">
            <span className="text-slate-500 font-medium flex items-center gap-1">
              <Tag className="w-3.5 h-3.5 text-slate-600" />
              Size:
            </span>
            {sizes.map((sz) => (
              <button
                key={sz}
                onClick={() => onFilterChange({ size: sz })}
                className={`px-2.5 py-1 rounded-md text-xs font-medium border transition-colors ${
                  filters.size === sz
                    ? 'border-slate-900 bg-slate-900 text-white'
                    : 'border-slate-200 bg-white text-slate-700 hover:border-slate-300'
                }`}
              >
                {sz}
              </button>
            ))}
          </div>

          {/* Sort & Count */}
          <div className="flex items-center gap-4 ml-auto">
            <span className="text-slate-500">
              Showing <strong className="text-slate-900">{totalResults}</strong> outfits
            </span>

            <div className="flex items-center gap-2">
              <label htmlFor="sort-by" className="text-slate-500 font-medium">Sort By:</label>
              <select
                id="sort-by"
                value={filters.sortBy}
                onChange={(e) => onFilterChange({ sortBy: e.target.value as any })}
                className="bg-slate-50 border border-slate-200 text-slate-800 rounded-md text-xs py-1 px-2 focus:outline-none focus:border-slate-900"
              >
                <option value="featured">Featured First</option>
                <option value="price_low_high">Price: Low to High</option>
                <option value="price_high_low">Price: High to Low</option>
                <option value="rating">Top Rated</option>
              </select>
            </div>
          </div>

        </div>

      </div>
    </div>
  );
};
