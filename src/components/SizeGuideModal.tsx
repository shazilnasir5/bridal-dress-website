import React from 'react';
import { X, Ruler, Sparkles } from 'lucide-react';

interface SizeGuideModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const SizeGuideModal: React.FC<SizeGuideModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-stone-950/70 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-2xl overflow-hidden relative max-w-xl w-full border border-amber-100">
        
        {/* Header */}
        <div className="p-4 bg-amber-950 text-amber-100 flex items-center justify-between border-b border-amber-900">
          <div className="flex items-center gap-2">
            <Ruler className="w-5 h-5 text-amber-300" />
            <h2 className="font-serif text-lg font-bold">Pakistani Garment Size Guide</h2>
          </div>
          <button
            onClick={onClose}
            className="p-1 rounded-full hover:bg-white/10 text-amber-200 hover:text-white"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 space-y-6 text-xs text-stone-700 overflow-y-auto max-h-[80vh]">
          
          <div className="bg-amber-50 p-3 rounded-xl border border-amber-200 text-amber-900 flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-amber-700 shrink-0" />
            <span>All measurements below are in <strong>Inches (")</strong>. Custom alterations & tailor adjustments are available upon request!</span>
          </div>

          {/* Size Table */}
          <div className="overflow-x-auto border border-stone-200 rounded-xl">
            <table className="w-full text-left text-xs">
              <thead className="bg-amber-950 text-amber-100 uppercase tracking-wider font-semibold">
                <tr>
                  <th className="p-2.5">Size</th>
                  <th className="p-2.5">Chest / Bust</th>
                  <th className="p-2.5">Waist</th>
                  <th className="p-2.5">Hips</th>
                  <th className="p-2.5">Shirt Length</th>
                  <th className="p-2.5">Shoulder</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-stone-200 bg-white">
                <tr>
                  <td className="p-2.5 font-bold text-stone-900">XS</td>
                  <td className="p-2.5">34" - 35"</td>
                  <td className="p-2.5">28" - 29"</td>
                  <td className="p-2.5">37" - 38"</td>
                  <td className="p-2.5">45" - 48"</td>
                  <td className="p-2.5">14"</td>
                </tr>
                <tr>
                  <td className="p-2.5 font-bold text-stone-900">S</td>
                  <td className="p-2.5">36" - 37"</td>
                  <td className="p-2.5">30" - 31"</td>
                  <td className="p-2.5">39" - 40"</td>
                  <td className="p-2.5">46" - 48"</td>
                  <td className="p-2.5">14.5"</td>
                </tr>
                <tr>
                  <td className="p-2.5 font-bold text-stone-900">M</td>
                  <td className="p-2.5">38" - 40"</td>
                  <td className="p-2.5">32" - 34"</td>
                  <td className="p-2.5">41" - 43"</td>
                  <td className="p-2.5">48" - 50"</td>
                  <td className="p-2.5">15"</td>
                </tr>
                <tr>
                  <td className="p-2.5 font-bold text-stone-900">L</td>
                  <td className="p-2.5">41" - 43"</td>
                  <td className="p-2.5">35" - 37"</td>
                  <td className="p-2.5">44" - 46"</td>
                  <td className="p-2.5">48" - 52"</td>
                  <td className="p-2.5">15.5"</td>
                </tr>
                <tr>
                  <td className="p-2.5 font-bold text-stone-900">XL</td>
                  <td className="p-2.5">44" - 46"</td>
                  <td className="p-2.5">38" - 40"</td>
                  <td className="p-2.5">47" - 49"</td>
                  <td className="p-2.5">50" - 52"</td>
                  <td className="p-2.5">16"</td>
                </tr>
              </tbody>
            </table>
          </div>

          {/* How to Measure Yourself */}
          <div className="space-y-2 pt-2 border-t border-stone-200">
            <h4 className="font-serif font-bold text-stone-900 text-sm">How to Measure Yourself:</h4>
            <ul className="list-disc list-inside space-y-1 text-stone-600 leading-relaxed">
              <li><strong>Bust:</strong> Measure around the fullest part of your chest with tape snug, not tight.</li>
              <li><strong>Waist:</strong> Measure at your natural waistline, usually 1 inch above the belly button.</li>
              <li><strong>Hips:</strong> Stand with feet together and measure around the fullest part of your hips.</li>
              <li><strong>Shirt / Lehenga Length:</strong> Measure from the top of shoulder down to the desired hemline.</li>
            </ul>
          </div>

          <button
            onClick={onClose}
            className="w-full py-2.5 rounded-xl bg-amber-950 text-amber-100 font-bold text-xs uppercase tracking-wider hover:bg-rose-950"
          >
            Got It! Close Guide
          </button>

        </div>

      </div>
    </div>
  );
};
