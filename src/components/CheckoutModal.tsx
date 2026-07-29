import React, { useState } from 'react';
import { X, CheckCircle, ShieldCheck, Truck, CreditCard, Banknote, Building, Calendar, Sparkles, MessageCircle } from 'lucide-react';
import { CartItem } from '../types';

interface CheckoutModalProps {
  isOpen: boolean;
  onClose: () => void;
  cartItems: CartItem[];
  onClearCart: () => void;
}

export const CheckoutModal: React.FC<CheckoutModalProps> = ({
  isOpen,
  onClose,
  cartItems,
  onClearCart
}) => {
  if (!isOpen) return null;

  const [step, setStep] = useState<'details' | 'success'>('details');

  // Form Fields
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [city, setCity] = useState('Karachi');
  const [address, setAddress] = useState('');
  const [deliveryType, setDeliveryType] = useState<'standard' | 'express'>('standard');
  const [paymentMethod, setPaymentMethod] = useState<'cod' | 'bank' | 'card'>('cod');
  const [agreeTerms, setAgreeTerms] = useState(true);
  const [orderId, setOrderId] = useState('');

  const formatPKR = (num: number) => 'PKR ' + num.toLocaleString('en-PK');

  const itemsSubtotal = cartItems.reduce((acc, item) => acc + (item.itemPrice * item.quantity), 0);
  const totalDeposit = cartItems.reduce((acc, item) => {
    return item.selectedMode === 'rent' ? acc + (item.securityDeposit * item.quantity) : acc;
  }, 0);
  const deliveryFee = deliveryType === 'express' ? 1000 : 500;
  const grandTotal = itemsSubtotal + totalDeposit + deliveryFee;

  const handleSubmitOrder = (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName || !phone || !address) {
      alert('Please complete all required customer details.');
      return;
    }
    if (!agreeTerms) {
      alert('Please accept the Rental Care & Terms Agreement.');
      return;
    }

    const generatedId = 'WS-' + Math.floor(100000 + Math.random() * 900000);
    setOrderId(generatedId);
    setStep('success');
  };

  const handleFinish = () => {
    onClearCart();
    onClose();
    setStep('details');
  };

  const pakistaniCities = [
    'Karachi', 'Lahore', 'Islamabad', 'Rawalpindi', 'Multan',
    'Faisalabad', 'Peshawar', 'Quetta', 'Sialkot', 'Gujranwala', 'Hyderabad'
  ];

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-stone-950/70 backdrop-blur-xs flex items-center justify-center p-3 sm:p-6">
      <div className="bg-white w-full max-w-2xl rounded-2xl shadow-2xl overflow-hidden relative border border-amber-100 max-h-[90vh] flex flex-col">
        
        {/* Modal Header */}
        <div className="p-4 bg-amber-950 text-amber-100 flex items-center justify-between border-b border-amber-900">
          <div className="flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-amber-300" />
            <h2 className="font-serif text-lg font-bold">
              {step === 'details' ? 'Wear & Share Checkout' : 'Order Confirmed! 🎉'}
            </h2>
          </div>
          <button
            onClick={onClose}
            className="p-1 rounded-full hover:bg-white/10 text-amber-200 hover:text-white"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {step === 'details' ? (
          <form onSubmit={handleSubmitOrder} className="p-6 overflow-y-auto space-y-6 flex-1 text-xs">
            
            {/* Customer Details */}
            <div className="space-y-3">
              <h3 className="font-serif text-sm font-bold text-stone-900 uppercase tracking-wider text-amber-900 border-b border-amber-100 pb-1">
                1. Customer & Delivery Address
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-stone-700 font-semibold mb-1">Full Name *</label>
                  <input
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="e.g. Ayesha Khan"
                    className="w-full bg-stone-50 border border-stone-300 rounded-lg py-2 px-3 text-stone-900 focus:outline-hidden focus:border-amber-700"
                  />
                </div>

                <div>
                  <label className="block text-stone-700 font-semibold mb-1">Phone / WhatsApp Number *</label>
                  <input
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="0300 1234567"
                    className="w-full bg-stone-50 border border-stone-300 rounded-lg py-2 px-3 text-stone-900 focus:outline-hidden focus:border-amber-700"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-stone-700 font-semibold mb-1">Email Address (Optional)</label>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="ayesha@example.com"
                    className="w-full bg-stone-50 border border-stone-300 rounded-lg py-2 px-3 text-stone-900 focus:outline-hidden focus:border-amber-700"
                  />
                </div>

                <div>
                  <label className="block text-stone-700 font-semibold mb-1">City *</label>
                  <select
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    className="w-full bg-stone-50 border border-stone-300 rounded-lg py-2 px-3 text-stone-900 focus:outline-hidden focus:border-amber-700"
                  >
                    {pakistaniCities.map((c) => (
                      <option key={c} value={c}>{c}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-stone-700 font-semibold mb-1">Shipping Street Address & Landmark *</label>
                <textarea
                  required
                  rows={2}
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  placeholder="House #, Street name, Block, Area..."
                  className="w-full bg-stone-50 border border-stone-300 rounded-lg py-2 px-3 text-stone-900 focus:outline-hidden focus:border-amber-700"
                />
              </div>
            </div>

            {/* Delivery Method */}
            <div className="space-y-2">
              <h3 className="font-serif text-sm font-bold text-stone-900 uppercase tracking-wider text-amber-900 border-b border-amber-100 pb-1">
                2. Shipping & Pick-up Service
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <label className={`p-3 rounded-xl border flex items-center gap-3 cursor-pointer transition-all ${
                  deliveryType === 'standard' ? 'border-amber-800 bg-amber-50/70' : 'border-stone-200'
                }`}>
                  <input
                    type="radio"
                    name="delivery"
                    checked={deliveryType === 'standard'}
                    onChange={() => setDeliveryType('standard')}
                    className="accent-amber-900"
                  />
                  <div>
                    <div className="font-semibold text-stone-900 flex items-center gap-1">
                      <Truck className="w-4 h-4 text-amber-800" />
                      Standard Courier (2-3 Days)
                    </div>
                    <div className="text-[11px] text-stone-500">Includes round-trip delivery & return pick-up (PKR 500)</div>
                  </div>
                </label>

                <label className={`p-3 rounded-xl border flex items-center gap-3 cursor-pointer transition-all ${
                  deliveryType === 'express' ? 'border-amber-800 bg-amber-50/70' : 'border-stone-200'
                }`}>
                  <input
                    type="radio"
                    name="delivery"
                    checked={deliveryType === 'express'}
                    onChange={() => setDeliveryType('express')}
                    className="accent-amber-900"
                  />
                  <div>
                    <div className="font-semibold text-stone-900 flex items-center gap-1">
                      <Sparkles className="w-4 h-4 text-rose-700" />
                      Same-Day VIP Delivery
                    </div>
                    <div className="text-[11px] text-stone-500">Available in Karachi & Lahore (PKR 1,000)</div>
                  </div>
                </label>
              </div>
            </div>

            {/* Payment Options */}
            <div className="space-y-2">
              <h3 className="font-serif text-sm font-bold text-stone-900 uppercase tracking-wider text-amber-900 border-b border-amber-100 pb-1">
                3. Select Payment Method
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                <button
                  type="button"
                  onClick={() => setPaymentMethod('cod')}
                  className={`p-3 rounded-xl border text-left flex items-center gap-2 transition-all ${
                    paymentMethod === 'cod' ? 'border-amber-900 bg-amber-900 text-white font-bold' : 'border-stone-200 bg-white text-stone-800'
                  }`}
                >
                  <Banknote className="w-4 h-4" />
                  <div>
                    <div>Cash on Delivery</div>
                    <div className="text-[10px] opacity-80">Pay upon delivery</div>
                  </div>
                </button>

                <button
                  type="button"
                  onClick={() => setPaymentMethod('bank')}
                  className={`p-3 rounded-xl border text-left flex items-center gap-2 transition-all ${
                    paymentMethod === 'bank' ? 'border-amber-900 bg-amber-900 text-white font-bold' : 'border-stone-200 bg-white text-stone-800'
                  }`}
                >
                  <Building className="w-4 h-4" />
                  <div>
                    <div>Bank Transfer</div>
                    <div className="text-[10px] opacity-80">Meezan / HBL / JazzCash</div>
                  </div>
                </button>

                <button
                  type="button"
                  onClick={() => setPaymentMethod('card')}
                  className={`p-3 rounded-xl border text-left flex items-center gap-2 transition-all ${
                    paymentMethod === 'card' ? 'border-amber-900 bg-amber-900 text-white font-bold' : 'border-stone-200 bg-white text-stone-800'
                  }`}
                >
                  <CreditCard className="w-4 h-4" />
                  <div>
                    <div>Debit / Credit Card</div>
                    <div className="text-[10px] opacity-80">Visa / Mastercard</div>
                  </div>
                </button>
              </div>
            </div>

            {/* Terms Agreement Checkbox */}
            <div className="p-3 bg-stone-50 rounded-xl border border-stone-200 space-y-2">
              <label className="flex items-start gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={agreeTerms}
                  onChange={(e) => setAgreeTerms(e.target.checked)}
                  className="mt-0.5 accent-amber-900 rounded"
                />
                <span className="text-[11px] text-stone-700 leading-relaxed">
                  I agree to the <strong>Wear & Share Rental Care Agreement</strong>: Outfits will be handled with care. Dry cleaning is taken care of by Wear & Share upon return. Security deposit will be refunded in full upon return inspection.
                </span>
              </label>
            </div>

            {/* Total & Submit */}
            <div className="pt-3 border-t border-stone-200 flex items-center justify-between">
              <div>
                <span className="text-[11px] text-stone-500 font-medium">Grand Total (Inc. Deposit & Shipping):</span>
                <div className="font-serif text-xl font-bold text-amber-950">{formatPKR(grandTotal)}</div>
              </div>

              <button
                type="submit"
                className="py-3 px-8 rounded-xl bg-amber-950 hover:bg-rose-950 text-amber-100 font-bold uppercase tracking-wider text-xs shadow-lg transition-all cursor-pointer"
              >
                Confirm Order & Reserve
              </button>
            </div>

          </form>
        ) : (
          /* Order Confirmation Screen */
          <div className="p-8 text-center space-y-5 overflow-y-auto">
            <div className="w-16 h-16 bg-emerald-100 text-emerald-700 rounded-full flex items-center justify-center mx-auto border border-emerald-300 shadow-md">
              <CheckCircle className="w-10 h-10" />
            </div>

            <div>
              <span className="text-xs font-semibold text-emerald-700 uppercase tracking-widest">
                Booking Successfully Placed!
              </span>
              <h3 className="font-serif text-2xl font-bold text-stone-900 mt-1">
                Thank You, {fullName}!
              </h3>
              <p className="text-xs text-stone-600 mt-1">
                Your order reference is <strong className="text-amber-950 font-mono text-sm">{orderId}</strong>.
              </p>
            </div>

            <div className="bg-stone-50 p-4 rounded-xl border border-stone-200 text-xs text-left space-y-2 max-w-md mx-auto">
              <div className="flex justify-between border-b border-stone-200 pb-2 font-semibold text-stone-800">
                <span>Shipping Address:</span>
                <span>{city}, Pakistan</span>
              </div>
              <div className="text-stone-600">{address}</div>
              <div className="flex justify-between text-stone-600 pt-1">
                <span>Payment Method:</span>
                <span className="font-semibold uppercase text-amber-900">{paymentMethod}</span>
              </div>
              <div className="flex justify-between text-stone-800 font-bold pt-1 border-t border-stone-200">
                <span>Total Amount Paid/Due:</span>
                <span className="text-amber-950">{formatPKR(grandTotal)}</span>
              </div>
            </div>

            <p className="text-xs text-stone-500 max-w-sm mx-auto">
              Our Wear & Share concierge team will contact you on WhatsApp <strong>({phone})</strong> within 1 hour to coordinate delivery & timing! 💖
            </p>

            <button
              onClick={handleFinish}
              className="px-8 py-3 rounded-full bg-amber-950 hover:bg-rose-950 text-amber-100 text-xs font-bold uppercase tracking-wider shadow-md transition-all cursor-pointer"
            >
              Continue Browsing Outfits
            </button>
          </div>
        )}

      </div>
    </div>
  );
};
