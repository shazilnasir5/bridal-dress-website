import React, { useState } from 'react';
import { X, Trash2, ShoppingBag, ShieldCheck, Tag, ArrowRight, Calendar, Info, MessageCircle } from 'lucide-react';
import { CartItem } from '../types';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  cartItems: CartItem[];
  onUpdateQuantity: (id: string, newQty: number) => void;
  onRemoveItem: (id: string) => void;
  onProceedToCheckout: () => void;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({
  isOpen,
  onClose,
  cartItems,
  onUpdateQuantity,
  onRemoveItem,
  onProceedToCheckout
}) => {
  if (!isOpen) return null;

  const [promoCode, setPromoCode] = useState('');
  const [discountPercent, setDiscountPercent] = useState(0);
  const [promoApplied, setPromoApplied] = useState(false);
  const [promoError, setPromoError] = useState('');

  const formatPKR = (num: number) => 'PKR ' + num.toLocaleString('en-PK');

  // Subtotals calculation
  const itemsSubtotal = cartItems.reduce((acc, item) => acc + (item.itemPrice * item.quantity), 0);
  const totalSecurityDeposit = cartItems.reduce((acc, item) => {
    return item.selectedMode === 'rent' ? acc + (item.securityDeposit * item.quantity) : acc;
  }, 0);

  const discountAmount = Math.round((itemsSubtotal * discountPercent) / 100);
  const finalTotal = itemsSubtotal - discountAmount + totalSecurityDeposit;

  const handleApplyPromo = () => {
    if (promoCode.trim().toUpperCase() === 'WEARSHARE10') {
      setDiscountPercent(10);
      setPromoApplied(true);
      setPromoError('');
    } else if (promoCode.trim().toUpperCase() === 'BRIDAL15') {
      setDiscountPercent(15);
      setPromoApplied(true);
      setPromoError('');
    } else {
      setPromoError('Invalid code. Try WEARSHARE10 or BRIDAL15');
    }
  };

  const handleWhatsAppCheckout = () => {
    if (cartItems.length === 0) return;
    
    let itemsSummary = '';
    cartItems.forEach((item, index) => {
      itemsSummary += `${index + 1}. *${item.outfit.title}*\n   - Option: ${item.selectedMode.toUpperCase()} | Size: ${item.selectedSize}\n`;
      if (item.selectedMode === 'rent') {
        itemsSummary += `   - Dates: ${item.rentalStartDate} to ${item.rentalEndDate} (${item.rentalDuration?.replace('_', ' ')})\n`;
      }
      itemsSummary += `   - Price: ${formatPKR(item.itemPrice * item.quantity)}\n\n`;
    });

    const text = encodeURIComponent(
      `🌸 *Wear & Share Order / Booking Request* 🌸\n\n` +
      `Hello team! I'd like to place an order for the following items:\n\n` +
      itemsSummary +
      `------------------------\n` +
      `Items Total: ${formatPKR(itemsSubtotal)}\n` +
      `Refundable Deposit: ${formatPKR(totalSecurityDeposit)}\n` +
      `*Grand Total: ${formatPKR(finalTotal)}*\n\n` +
      `Please let me know the payment instructions! Thank you! 💖`
    );

    window.open(`https://wa.me/923001234567?text=${text}`, '_blank');
  };

  return (
    <div className="fixed inset-0 z-50 overflow-hidden bg-stone-950/60 backdrop-blur-xs flex justify-end">
      <div className="bg-white w-full max-w-md h-full shadow-2xl flex flex-col justify-between border-l border-amber-100 transform transition-transform duration-300">
        
        {/* Header */}
        <div className="p-4 border-b border-stone-200 flex items-center justify-between bg-amber-950 text-amber-100">
          <div className="flex items-center gap-2">
            <ShoppingBag className="w-5 h-5 text-amber-300" />
            <h2 className="font-serif text-lg font-bold">Your Rental & Shopping Bag</h2>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-full hover:bg-white/10 text-amber-200 hover:text-white transition-colors cursor-pointer"
            aria-label="Close bag"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Cart Item List */}
        <div className="p-4 overflow-y-auto flex-1 space-y-4">
          {cartItems.length === 0 ? (
            <div className="py-16 text-center text-stone-500 space-y-3">
              <ShoppingBag className="w-12 h-12 text-stone-300 mx-auto stroke-1" />
              <p className="font-serif text-base font-medium text-stone-800">Your bag is currently empty</p>
              <p className="text-xs text-stone-500 max-w-xs mx-auto">
                Explore our Bridal, Party Wear, and Formals available for Rent and Sale.
              </p>
              <button
                onClick={onClose}
                className="mt-3 px-6 py-2 rounded-full bg-amber-950 text-amber-100 text-xs font-semibold hover:bg-rose-950 transition-colors"
              >
                Browse Outfits
              </button>
            </div>
          ) : (
            cartItems.map((item) => (
              <div
                key={item.id}
                className="p-3 bg-stone-50 rounded-xl border border-stone-200 flex gap-3 relative group"
              >
                {/* Outfit Image */}
                <div className="w-20 h-24 rounded-lg overflow-hidden bg-stone-200 shrink-0">
                  <img
                    src={item.outfit.image}
                    alt={item.outfit.title}
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                </div>

                {/* Info */}
                <div className="flex-1 flex flex-col justify-between text-xs">
                  <div>
                    <div className="flex items-center justify-between">
                      <span className={`text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded ${
                        item.selectedMode === 'rent' ? 'bg-rose-900 text-white' : 'bg-amber-800 text-white'
                      }`}>
                        {item.selectedMode === 'rent' ? 'Rent' : 'Buy'}
                      </span>

                      <button
                        onClick={() => onRemoveItem(item.id)}
                        className="text-stone-400 hover:text-rose-600 transition-colors"
                        aria-label="Remove item"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>

                    <h4 className="font-serif font-bold text-stone-900 line-clamp-1 mt-1">
                      {item.outfit.title}
                    </h4>

                    <p className="text-[11px] text-stone-500 mt-0.5">
                      Size: <strong>{item.selectedSize}</strong>
                    </p>

                    {item.selectedMode === 'rent' && (
                      <div className="mt-1 text-[10px] text-rose-950 font-medium flex items-center gap-1">
                        <Calendar className="w-3 h-3 text-rose-700 shrink-0" />
                        <span>{item.rentalStartDate} to {item.rentalEndDate} ({item.rentalDuration?.replace('_', ' ')})</span>
                      </div>
                    )}
                  </div>

                  {/* Quantity & Price */}
                  <div className="flex items-baseline justify-between pt-1 border-t border-stone-200/60 mt-1">
                    <span className="font-semibold text-amber-950">
                      {formatPKR(item.itemPrice)}
                    </span>

                    {item.selectedMode === 'rent' && (
                      <span className="text-[10px] text-stone-500">
                        Deposit: {formatPKR(item.securityDeposit)}
                      </span>
                    )}
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Footer Summary & Checkout Actions */}
        {cartItems.length > 0 && (
          <div className="p-4 bg-stone-50 border-t border-stone-200 space-y-3">
            
            {/* Promo Code Box */}
            <div className="flex items-center gap-2">
              <input
                type="text"
                placeholder="Promo code (e.g. WEARSHARE10)"
                value={promoCode}
                onChange={(e) => setPromoCode(e.target.value)}
                className="flex-1 bg-white border border-stone-300 rounded-lg text-xs py-1.5 px-3 uppercase text-stone-900"
              />
              <button
                onClick={handleApplyPromo}
                className="px-3 py-1.5 bg-stone-800 text-white text-xs font-semibold rounded-lg hover:bg-stone-900"
              >
                Apply
              </button>
            </div>

            {promoApplied && (
              <p className="text-[11px] text-emerald-700 font-medium flex items-center gap-1">
                <Tag className="w-3.5 h-3.5" />
                Promo applied: {discountPercent}% discount!
              </p>
            )}

            {promoError && (
              <p className="text-[11px] text-rose-600">{promoError}</p>
            )}

            {/* Calculations Breakdown */}
            <div className="space-y-1 text-xs text-stone-600 pt-2 border-t border-stone-200">
              <div className="flex justify-between">
                <span>Items Subtotal:</span>
                <span className="font-semibold text-stone-800">{formatPKR(itemsSubtotal)}</span>
              </div>

              {discountAmount > 0 && (
                <div className="flex justify-between text-emerald-700">
                  <span>Discount ({discountPercent}%):</span>
                  <span>-{formatPKR(discountAmount)}</span>
                </div>
              )}

              {totalSecurityDeposit > 0 && (
                <div className="flex justify-between text-rose-900">
                  <span className="flex items-center gap-1">
                    <ShieldCheck className="w-3.5 h-3.5 text-rose-700" />
                    Refundable Security Deposit:
                  </span>
                  <span className="font-semibold">{formatPKR(totalSecurityDeposit)}</span>
                </div>
              )}

              <div className="flex justify-between text-sm font-bold text-stone-900 pt-2 border-t border-stone-300">
                <span>Total Amount Payable:</span>
                <span className="text-amber-950 font-serif text-base">{formatPKR(finalTotal)}</span>
              </div>
            </div>

            {totalSecurityDeposit > 0 && (
              <div className="bg-amber-100/60 p-2 rounded-lg text-[10px] text-amber-900 flex items-center gap-1.5 border border-amber-200">
                <Info className="w-3.5 h-3.5 shrink-0 text-amber-800" />
                <span>Security deposit is 100% refunded to your bank account upon outfit return.</span>
              </div>
            )}

            {/* Checkout Action Buttons */}
            <div className="space-y-2 pt-1">
              <button
                onClick={onProceedToCheckout}
                className="w-full py-3 rounded-xl bg-amber-950 hover:bg-rose-950 text-amber-100 font-bold text-xs uppercase tracking-wider transition-all shadow-md flex items-center justify-center gap-2 cursor-pointer"
              >
                <span>Proceed To Secure Checkout</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                onClick={handleWhatsAppCheckout}
                className="w-full py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-xs transition-colors flex items-center justify-center gap-2 cursor-pointer"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Quick WhatsApp Order 💌</span>
              </button>
            </div>

          </div>
        )}

      </div>
    </div>
  );
};
