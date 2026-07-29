import React, { useState } from 'react';
import { X, Star, Calendar, ShieldCheck, Check, MessageCircle, ShoppingBag, Info, Ruler, Sparkles, Heart } from 'lucide-react';
import { Outfit, RentalDuration, OutfitSize, CustomMeasurements } from '../types';

interface ProductDetailModalProps {
  outfit: Outfit | null;
  onClose: () => void;
  onAddToCart: (
    outfit: Outfit,
    mode: 'rent' | 'buy',
    size: OutfitSize,
    duration?: RentalDuration,
    startDate?: string,
    endDate?: string,
    customMeasurements?: CustomMeasurements
  ) => void;
  isWishlisted: boolean;
  onToggleWishlist: (outfit: Outfit) => void;
  onOpenSizeGuide: () => void;
}

export const ProductDetailModal: React.FC<ProductDetailModalProps> = ({
  outfit,
  onClose,
  onAddToCart,
  isWishlisted,
  onToggleWishlist,
  onOpenSizeGuide
}) => {
  if (!outfit) return null;

  // Selected state
  const [selectedMode, setSelectedMode] = useState<'rent' | 'buy'>(
    outfit.availableForRent ? 'rent' : 'buy'
  );
  const [selectedDuration, setSelectedDuration] = useState<RentalDuration>('3_days');
  const [selectedSize, setSelectedSize] = useState<OutfitSize>(outfit.availableSizes[0] || 'M');
  const [activeImageIndex, setActiveImageIndex] = useState(0);

  // Default dates: tomorrow as start date, tomorrow + duration days as end date
  const getInitialDates = (durationKey: RentalDuration) => {
    const today = new Date();
    const start = new Date(today);
    start.setDate(today.getDate() + 2); // 2 days ahead
    const daysToAdd = durationKey === '3_days' ? 3 : durationKey === '5_days' ? 5 : 7;
    const end = new Date(start);
    end.setDate(start.getDate() + daysToAdd);
    
    return {
      start: start.toISOString().split('T')[0],
      end: end.toISOString().split('T')[0]
    };
  };

  const initialDates = getInitialDates(selectedDuration);
  const [rentalStartDate, setRentalStartDate] = useState(initialDates.start);
  const [rentalEndDate, setRentalEndDate] = useState(initialDates.end);

  // Custom measurements state
  const [customBust, setCustomBust] = useState('36');
  const [customWaist, setCustomWaist] = useState('30');
  const [customHips, setCustomHips] = useState('40');
  const [customShirtLen, setCustomShirtLen] = useState('48');
  const [customTrouserLen, setCustomTrouserLen] = useState('38');
  const [customNotes, setCustomNotes] = useState('');

  // Update end date when duration or start date changes
  const handleDurationChange = (dur: RentalDuration) => {
    setSelectedDuration(dur);
    const start = new Date(rentalStartDate || Date.now());
    const daysToAdd = dur === '3_days' ? 3 : dur === '5_days' ? 5 : 7;
    const end = new Date(start);
    end.setDate(start.getDate() + daysToAdd);
    setRentalEndDate(end.toISOString().split('T')[0]);
  };

  const handleStartDateChange = (dateStr: string) => {
    setRentalStartDate(dateStr);
    const start = new Date(dateStr);
    const daysToAdd = selectedDuration === '3_days' ? 3 : selectedDuration === '5_days' ? 5 : 7;
    const end = new Date(start);
    end.setDate(start.getDate() + daysToAdd);
    setRentalEndDate(end.toISOString().split('T')[0]);
  };

  const formatPKR = (num: number) => 'PKR ' + num.toLocaleString('en-PK');

  const currentPrice = selectedMode === 'rent'
    ? outfit.details.rentPrices[selectedDuration]
    : outfit.details.buyPrice || outfit.details.retailPrice;

  const handleAddCartSubmit = () => {
    const customMeas: CustomMeasurements | undefined = selectedSize === 'Custom' ? {
      bust: customBust,
      waist: customWaist,
      hips: customHips,
      shirtLength: customShirtLen,
      trouserLength: customTrouserLen,
      notes: customNotes
    } : undefined;

    onAddToCart(
      outfit,
      selectedMode,
      selectedSize,
      selectedMode === 'rent' ? selectedDuration : undefined,
      selectedMode === 'rent' ? rentalStartDate : undefined,
      selectedMode === 'rent' ? rentalEndDate : undefined,
      customMeas
    );
  };

  // Pre-formatted WhatsApp Inquiry conforming to business intro provided by user!
  const handleWhatsAppInquiry = () => {
    const modeText = selectedMode === 'rent'
      ? `RENT (${selectedDuration.replace('_', ' ')} from ${rentalStartDate} to ${rentalEndDate})`
      : 'BUY (Purchase)';

    const text = encodeURIComponent(
      `🌸 *Wear & Share Outfit Inquiry* 🌸\n\n` +
      `Hello! I am interested in the following outfit from your website:\n` +
      `👗 *Outfit:* ${outfit.title}\n` +
      `🛍 *Option:* ${modeText}\n` +
      `📐 *Size:* ${selectedSize}${selectedSize === 'Custom' ? ` (Bust: ${customBust}", Waist: ${customWaist}", Hips: ${customHips}")` : ''}\n` +
      `💰 *Estimated Price:* ${formatPKR(currentPrice)}${selectedMode === 'rent' ? ` + Deposit ${formatPKR(outfit.details.securityDeposit)}` : ''}\n\n` +
      `Please confirm availability and booking details! Thank you! 💫`
    );

    window.open(`https://wa.me/923001234567?text=${text}`, '_blank');
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-stone-950/70 backdrop-blur-xs flex items-center justify-center p-2 sm:p-4">
      <div className="bg-white w-full max-w-4xl rounded-2xl shadow-2xl overflow-hidden relative max-h-[92vh] flex flex-col md:flex-row border border-amber-100">
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-20 p-2 rounded-full bg-stone-900/60 text-white hover:bg-stone-900 transition-colors shadow-lg cursor-pointer"
          aria-label="Close modal"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Left Column: Image Gallery */}
        <div className="md:w-1/2 bg-stone-100 flex flex-col p-4 justify-between border-b md:border-b-0 md:border-r border-stone-200">
          <div className="relative aspect-3/4 rounded-xl overflow-hidden bg-white shadow-inner mb-3">
            <img
              src={outfit.galleryImages[activeImageIndex] || outfit.image}
              alt={outfit.title}
              className="w-full h-full object-cover object-top"
              referrerPolicy="no-referrer"
            />
            
            <div className="absolute top-3 left-3 bg-rose-950 text-amber-100 text-[10px] font-bold uppercase tracking-wider px-3 py-1 rounded-md shadow-md">
              {outfit.category}
            </div>

            <button
              onClick={() => onToggleWishlist(outfit)}
              className={`absolute top-3 right-3 p-2 rounded-full shadow-md backdrop-blur-md ${
                isWishlisted ? 'bg-rose-600 text-white' : 'bg-white/80 text-stone-700 hover:text-rose-600'
              }`}
            >
              <Heart className={`w-4 h-4 ${isWishlisted ? 'fill-current' : ''}`} />
            </button>
          </div>

          {/* Thumbnails */}
          {outfit.galleryImages.length > 1 && (
            <div className="flex items-center gap-2 overflow-x-auto pb-1">
              {outfit.galleryImages.map((img, idx) => (
                <button
                  key={idx}
                  onClick={() => setActiveImageIndex(idx)}
                  className={`w-16 h-20 rounded-lg overflow-hidden border-2 transition-all cursor-pointer ${
                    activeImageIndex === idx ? 'border-amber-700 ring-2 ring-amber-300' : 'border-transparent opacity-70 hover:opacity-100'
                  }`}
                >
                  <img src={img} alt="Thumbnail" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Right Column: Outfit Specs & Booking Options */}
        <div className="md:w-1/2 p-6 overflow-y-auto flex flex-col justify-between space-y-5">
          
          <div>
            {/* Title & Ratings */}
            <div className="flex items-center gap-2 text-xs text-amber-800 font-semibold uppercase tracking-wider">
              <span>{outfit.details.designer || 'Wear & Share Collection'}</span>
              <span>•</span>
              <div className="flex items-center gap-1 text-amber-600">
                <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                <span>{outfit.rating} ({outfit.reviewsCount} reviews)</span>
              </div>
            </div>

            <h2 className="font-serif text-xl sm:text-2xl font-bold text-stone-900 mt-1">
              {outfit.title}
            </h2>

            <p className="text-xs text-stone-600 mt-2 leading-relaxed">
              {outfit.description}
            </p>

            {/* Rent vs Buy Mode Switcher Tabs */}
            <div className="mt-5 p-1 bg-stone-100 rounded-xl flex items-center border border-amber-200/70">
              {outfit.availableForRent && (
                <button
                  onClick={() => setSelectedMode('rent')}
                  className={`flex-1 py-2 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                    selectedMode === 'rent'
                      ? 'bg-rose-950 text-amber-100 shadow-md'
                      : 'text-stone-600 hover:text-stone-900'
                  }`}
                >
                  🛍 Rent Outfit
                </button>
              )}
              {outfit.availableForBuy && (
                <button
                  onClick={() => setSelectedMode('buy')}
                  className={`flex-1 py-2 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                    selectedMode === 'buy'
                      ? 'bg-amber-900 text-amber-50 shadow-md'
                      : 'text-stone-600 hover:text-stone-900'
                  }`}
                >
                  👗 Buy Outfit
                </button>
              )}
            </div>

            {/* Dynamic Rent Duration Picker */}
            {selectedMode === 'rent' && (
              <div className="mt-4 p-4 bg-rose-50/50 rounded-xl border border-rose-200/80 space-y-3">
                <div className="flex items-center justify-between text-xs font-semibold text-stone-800">
                  <span className="flex items-center gap-1 text-rose-900">
                    <Calendar className="w-4 h-4 text-rose-700" />
                    Select Rental Duration:
                  </span>
                  <span className="text-[11px] text-stone-500 font-normal">Standard 3, 5 or 7 days</span>
                </div>

                <div className="grid grid-cols-3 gap-2 text-xs">
                  <button
                    onClick={() => handleDurationChange('3_days')}
                    className={`py-2 px-3 rounded-lg border text-center font-medium transition-all ${
                      selectedDuration === '3_days'
                        ? 'border-rose-900 bg-rose-900 text-white font-bold'
                        : 'border-stone-200 bg-white text-stone-700 hover:border-rose-300'
                    }`}
                  >
                    <div>3 Days</div>
                    <div className="text-[10px] opacity-90">{formatPKR(outfit.details.rentPrices['3_days'])}</div>
                  </button>

                  <button
                    onClick={() => handleDurationChange('5_days')}
                    className={`py-2 px-3 rounded-lg border text-center font-medium transition-all ${
                      selectedDuration === '5_days'
                        ? 'border-rose-900 bg-rose-900 text-white font-bold'
                        : 'border-stone-200 bg-white text-stone-700 hover:border-rose-300'
                    }`}
                  >
                    <div>5 Days</div>
                    <div className="text-[10px] opacity-90">{formatPKR(outfit.details.rentPrices['5_days'])}</div>
                  </button>

                  <button
                    onClick={() => handleDurationChange('7_days')}
                    className={`py-2 px-3 rounded-lg border text-center font-medium transition-all ${
                      selectedDuration === '7_days'
                        ? 'border-rose-900 bg-rose-900 text-white font-bold'
                        : 'border-stone-200 bg-white text-stone-700 hover:border-rose-300'
                    }`}
                  >
                    <div>7 Days</div>
                    <div className="text-[10px] opacity-90">{formatPKR(outfit.details.rentPrices['7_days'])}</div>
                  </button>
                </div>

                {/* Rental Date Inputs */}
                <div className="grid grid-cols-2 gap-3 pt-2">
                  <div>
                    <label className="block text-[11px] font-semibold text-stone-700 mb-1">
                      Event / Delivery Date:
                    </label>
                    <input
                      type="date"
                      value={rentalStartDate}
                      onChange={(e) => handleStartDateChange(e.target.value)}
                      className="w-full bg-white border border-stone-300 rounded-lg text-xs py-1.5 px-2 text-stone-800"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-semibold text-stone-700 mb-1">
                      Return Pick-up Date:
                    </label>
                    <input
                      type="date"
                      value={rentalEndDate}
                      readOnly
                      className="w-full bg-stone-100 border border-stone-200 rounded-lg text-xs py-1.5 px-2 text-stone-600"
                    />
                  </div>
                </div>

                {/* Security Deposit callout */}
                <div className="flex items-center gap-1.5 text-[11px] text-amber-900 bg-amber-100/70 p-2 rounded-lg border border-amber-200">
                  <Info className="w-3.5 h-3.5 shrink-0 text-amber-800" />
                  <span>
                    Refundable Deposit: <strong>{formatPKR(outfit.details.securityDeposit)}</strong> (100% returned upon outfit return pick-up).
                  </span>
                </div>
              </div>
            )}

            {/* Size Selector */}
            <div className="mt-4 space-y-2">
              <div className="flex items-center justify-between text-xs font-semibold text-stone-800">
                <span>Select Size:</span>
                <button
                  onClick={onOpenSizeGuide}
                  className="text-amber-800 hover:underline flex items-center gap-1 text-[11px]"
                >
                  <Ruler className="w-3.5 h-3.5" />
                  Pakistani Size Guide & Measurement Help
                </button>
              </div>

              <div className="flex items-center gap-2 overflow-x-auto">
                {outfit.availableSizes.map((sz) => (
                  <button
                    key={sz}
                    onClick={() => setSelectedSize(sz)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition-all cursor-pointer ${
                      selectedSize === sz
                        ? 'border-amber-900 bg-amber-950 text-white shadow-xs'
                        : 'border-stone-200 bg-white text-stone-700 hover:border-amber-300'
                    }`}
                  >
                    {sz}
                  </button>
                ))}
              </div>

              {/* Custom Measurement Form if 'Custom' selected */}
              {selectedSize === 'Custom' && (
                <div className="p-3 bg-amber-50/70 rounded-xl border border-amber-200 text-xs space-y-2 mt-2">
                  <p className="font-semibold text-amber-950 flex items-center gap-1">
                    <Sparkles className="w-3.5 h-3.5 text-amber-700" />
                    Enter Custom Measurements (in Inches):
                  </p>
                  <div className="grid grid-cols-3 gap-2">
                    <div>
                      <label className="text-[10px] text-stone-600 block">Chest / Bust:</label>
                      <input
                        type="text"
                        value={customBust}
                        onChange={(e) => setCustomBust(e.target.value)}
                        className="w-full bg-white border border-stone-300 rounded px-2 py-1 text-xs"
                      />
                    </div>
                    <div>
                      <label className="text-[10px] text-stone-600 block">Waist:</label>
                      <input
                        type="text"
                        value={customWaist}
                        onChange={(e) => setCustomWaist(e.target.value)}
                        className="w-full bg-white border border-stone-300 rounded px-2 py-1 text-xs"
                      />
                    </div>
                    <div>
                      <label className="text-[10px] text-stone-600 block">Hips:</label>
                      <input
                        type="text"
                        value={customHips}
                        onChange={(e) => setCustomHips(e.target.value)}
                        className="w-full bg-white border border-stone-300 rounded px-2 py-1 text-xs"
                      />
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    <div>
                      <label className="text-[10px] text-stone-600 block">Shirt Length:</label>
                      <input
                        type="text"
                        value={customShirtLen}
                        onChange={(e) => setCustomShirtLen(e.target.value)}
                        className="w-full bg-white border border-stone-300 rounded px-2 py-1 text-xs"
                      />
                    </div>
                    <div>
                      <label className="text-[10px] text-stone-600 block">Trouser/Lehenga Length:</label>
                      <input
                        type="text"
                        value={customTrouserLen}
                        onChange={(e) => setCustomTrouserLen(e.target.value)}
                        className="w-full bg-white border border-stone-300 rounded px-2 py-1 text-xs"
                      />
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Outfit Specifications Accordion / Summary */}
            <div className="mt-4 pt-3 border-t border-stone-200 space-y-1 text-xs text-stone-600">
              <div className="flex justify-between">
                <span className="font-semibold text-stone-800">Fabric:</span>
                <span>{outfit.details.fabric}</span>
              </div>
              <div className="flex justify-between">
                <span className="font-semibold text-stone-800">Embellishment:</span>
                <span>{outfit.details.workType}</span>
              </div>
              <div className="flex justify-between">
                <span className="font-semibold text-stone-800">Included Pieces:</span>
                <span>{outfit.details.piecesIncluded.join(', ')}</span>
              </div>
            </div>

          </div>

          {/* Pricing & CTA Buttons */}
          <div className="pt-4 border-t border-stone-200 space-y-3">
            
            <div className="flex items-baseline justify-between">
              <div>
                <span className="text-xs text-stone-500 font-medium">
                  {selectedMode === 'rent' ? `Total Rental (${selectedDuration.replace('_', ' ')})` : 'Purchase Price'}
                </span>
                <div className="text-2xl font-serif font-bold text-amber-950">
                  {formatPKR(currentPrice)}
                </div>
              </div>
              
              {selectedMode === 'rent' && (
                <div className="text-right text-xs text-stone-500">
                  <span>+ Security Deposit</span>
                  <div className="font-semibold text-stone-800">{formatPKR(outfit.details.securityDeposit)}</div>
                </div>
              )}
            </div>

            {/* CTA Buttons */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              <button
                onClick={handleAddCartSubmit}
                className="w-full py-3 rounded-xl bg-amber-950 hover:bg-rose-950 text-amber-50 text-xs font-bold uppercase tracking-wider transition-all shadow-md flex items-center justify-center gap-2 cursor-pointer"
              >
                <ShoppingBag className="w-4 h-4 text-amber-300" />
                <span>Add To Cart ({selectedMode === 'rent' ? 'Rent' : 'Buy'})</span>
              </button>

              <button
                onClick={handleWhatsAppInquiry}
                className="w-full py-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold uppercase tracking-wider transition-all shadow-md flex items-center justify-center gap-2 cursor-pointer"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Inquire on WhatsApp 💌</span>
              </button>
            </div>

            <div className="flex items-center justify-center gap-4 text-[11px] text-stone-500 pt-1">
              <span className="flex items-center gap-1">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
                Sanitized & Steamed
              </span>
              <span className="flex items-center gap-1">
                <Check className="w-3.5 h-3.5 text-emerald-600" />
                Hassle-Free Return Pickup
              </span>
            </div>

          </div>

        </div>

      </div>
    </div>
  );
};
