export type CategoryType = 'Bridal Wear' | 'Party Wear' | 'Formal & Semi-Formals' | 'Accessories';
export type ListingMode = 'rent' | 'buy' | 'all';
export type RentalDuration = '3_days' | '5_days' | '7_days';
export type OutfitSize = 'XS' | 'S' | 'M' | 'L' | 'XL' | 'Custom';
export type OutfitCondition = 'Brand New' | 'Pristine' | 'Like New';

export interface OutfitDetail {
  fabric: string;
  workType: string;
  piecesIncluded: string[];
  color: string;
  condition: OutfitCondition;
  retailPrice: number;
  rentPrices: {
    '3_days': number;
    '5_days': number;
    '7_days': number;
  };
  buyPrice?: number;
  securityDeposit: number;
  designer?: string;
}

export interface Outfit {
  id: string;
  title: string;
  category: CategoryType;
  availableForRent: boolean;
  availableForBuy: boolean;
  isFeatured?: boolean;
  isTrending?: boolean;
  rating: number;
  reviewsCount: number;
  image: string;
  galleryImages: string[];
  description: string;
  details: OutfitDetail;
  availableSizes: OutfitSize[];
  colors: string[];
}

export interface CustomMeasurements {
  bust: string;
  waist: string;
  hips: string;
  shirtLength: string;
  trouserLength: string;
  notes?: string;
}

export interface CartItem {
  id: string; // unique item id in cart
  outfit: Outfit;
  selectedMode: 'rent' | 'buy';
  selectedSize: OutfitSize;
  rentalDuration?: RentalDuration;
  rentalStartDate?: string;
  rentalEndDate?: string;
  customMeasurements?: CustomMeasurements;
  itemPrice: number;
  securityDeposit: number;
  quantity: number;
}

export interface FilterState {
  search: string;
  category: string; // 'All' or specific category
  mode: ListingMode;
  size: string; // 'All' or specific size
  priceMax: number;
  color: string;
  sortBy: 'featured' | 'price_low_high' | 'price_high_low' | 'rating';
}

export interface RentalInquiry {
  outfitTitle: string;
  outfitId: string;
  mode: 'rent' | 'buy';
  size: OutfitSize;
  dates?: string;
  userName?: string;
  phone?: string;
}

export interface Review {
  id: string;
  author: string;
  city: string;
  rating: number;
  comment: string;
  date: string;
  outfitName: string;
  outfitImage?: string;
}
