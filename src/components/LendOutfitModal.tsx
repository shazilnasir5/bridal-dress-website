import React, { useState } from 'react';
import { X, Shirt, Upload, CheckCircle, Sparkles } from 'lucide-react';

interface LendOutfitModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const LendOutfitModal: React.FC<LendOutfitModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  const [submitted, setSubmitted] = useState(false);
  const [designerName, setDesignerName] = useState('');
  const [category, setCategory] = useState('Bridal Wear');
  const [originalPrice, setOriginalPrice] = useState('');
  const [size, setSize] = useState('Medium');
  const [city, setCity] = useState('Karachi');
  const [phone, setPhone] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-stone-950/70 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-2xl overflow-hidden relative max-w-lg w-full border border-amber-100">
        
        {/* Header */}
        <div className="p-4 bg-amber-950 text-amber-100 flex items-center justify-between border-b border-amber-900">
          <div className="flex items-center gap-2">
            <Shirt className="w-5 h-5 text-amber-300" />
            <h2 className="font-serif text-lg font-bold">Lend Your Closet & Earn</h2>
          </div>
          <button
            onClick={onClose}
            className="p-1 rounded-full hover:bg-white/10 text-amber-200 hover:text-white"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {!submitted ? (
          <form onSubmit={handleSubmit} className="p-6 space-y-4 text-xs">
            <div className="bg-amber-50 p-3 rounded-xl border border-amber-200 text-amber-900 space-y-1">
              <p className="font-bold flex items-center gap-1 text-xs">
                <Sparkles className="w-3.5 h-3.5 text-amber-700" />
                Turn Your Unworn Bridal & Party Dresses Into Income!
              </p>
              <p className="text-[11px] text-amber-800">
                Wear & Share handles dry-cleaning, logistics, security deposits, and insurance. You earn money every time your dress is rented out!
              </p>
            </div>

            <div>
              <label className="block text-stone-700 font-semibold mb-1">Outfit Title / Designer Name *</label>
              <input
                type="text"
                required
                value={designerName}
                onChange={(e) => setDesignerName(e.target.value)}
                placeholder="e.g. Suffuse Crimson Bridal Lehenga"
                className="w-full bg-stone-50 border border-stone-300 rounded-lg p-2 text-stone-900"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-stone-700 font-semibold mb-1">Category *</label>
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  className="w-full bg-stone-50 border border-stone-300 rounded-lg p-2 text-stone-900"
                >
                  <option value="Bridal Wear">Bridal Wear</option>
                  <option value="Party Wear">Party Wear</option>
                  <option value="Formal & Semi-Formals">Formal & Semi-Formals</option>
                </select>
              </div>

              <div>
                <label className="block text-stone-700 font-semibold mb-1">Size *</label>
                <select
                  value={size}
                  onChange={(e) => setSize(e.target.value)}
                  className="w-full bg-stone-50 border border-stone-300 rounded-lg p-2 text-stone-900"
                >
                  <option value="Small">Small (S)</option>
                  <option value="Medium">Medium (M)</option>
                  <option value="Large">Large (L)</option>
                  <option value="Custom">Custom</option>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-stone-700 font-semibold mb-1">Original Retail Price (PKR) *</label>
                <input
                  type="number"
                  required
                  value={originalPrice}
                  onChange={(e) => setOriginalPrice(e.target.value)}
                  placeholder="e.g. 150000"
                  className="w-full bg-stone-50 border border-stone-300 rounded-lg p-2 text-stone-900"
                />
              </div>

              <div>
                <label className="block text-stone-700 font-semibold mb-1">City *</label>
                <input
                  type="text"
                  required
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  placeholder="Karachi / Lahore / etc."
                  className="w-full bg-stone-50 border border-stone-300 rounded-lg p-2 text-stone-900"
                />
              </div>
            </div>

            <div>
              <label className="block text-stone-700 font-semibold mb-1">WhatsApp Phone Number *</label>
              <input
                type="tel"
                required
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="0300 1234567"
                className="w-full bg-stone-50 border border-stone-300 rounded-lg p-2 text-stone-900"
              />
            </div>

            <div className="p-4 border-2 border-dashed border-amber-300 rounded-xl bg-amber-50/50 text-center space-y-1">
              <Upload className="w-6 h-6 text-amber-700 mx-auto" />
              <p className="font-semibold text-stone-800">Photos of Outfit</p>
              <p className="text-[10px] text-stone-500">Our team will reach out on WhatsApp to collect high-res photos.</p>
            </div>

            <button
              type="submit"
              className="w-full py-3 rounded-xl bg-amber-950 hover:bg-rose-950 text-amber-100 font-bold uppercase tracking-wider shadow-md transition-all cursor-pointer"
            >
              Submit Outfit for Listing
            </button>
          </form>
        ) : (
          <div className="p-8 text-center space-y-4">
            <CheckCircle className="w-12 h-12 text-emerald-600 mx-auto" />
            <h3 className="font-serif text-xl font-bold text-stone-900">Submission Received!</h3>
            <p className="text-xs text-stone-600 leading-relaxed max-w-sm mx-auto">
              Thank you for sharing your outfit with Wear & Share! Our curation team will review your dress details and contact you on WhatsApp <strong>({phone})</strong> within 24 hours.
            </p>
            <button
              onClick={() => { setSubmitted(false); onClose(); }}
              className="px-6 py-2 rounded-full bg-amber-950 text-amber-100 text-xs font-semibold"
            >
              Close Window
            </button>
          </div>
        )}

      </div>
    </div>
  );
};
