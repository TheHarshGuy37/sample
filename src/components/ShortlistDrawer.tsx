import React from 'react';
import { Vendor, VendorPackage } from '../types';
import { X, Trash2, Star, MapPin, Heart, Sparkles } from 'lucide-react';

interface ShortlistDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  shortlistedVendors: Vendor[];
  totalBudget: number;
  onRemove: (vendorId: string) => void;
  onClearAll: () => void;
  onSelectVendor: (vendor: Vendor) => void;
  onRequestBooking: (vendor: Vendor, selectedPackage?: VendorPackage) => void;
}

export const ShortlistDrawer: React.FC<ShortlistDrawerProps> = ({
  isOpen,
  onClose,
  shortlistedVendors,
  totalBudget,
  onRemove,
  onClearAll,
  onSelectVendor,
  onRequestBooking,
}) => {
  if (!isOpen) return null;

  const formatINR = (val: number) =>
    new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0,
    }).format(val);

  // For per-plate catering services (< ₹2,500), estimate cost for 300 guests so totals feel realistic
  const estimateItemCost = (v: Vendor) => {
    if (v.category === 'Catering & Food Services' && v.basePrice < 5000) {
      return v.basePrice * 300;
    }
    return v.basePrice;
  };

  const estimatedTotal = shortlistedVendors.reduce(
    (sum, v) => sum + estimateItemCost(v),
    0
  );
  const withinBudget = estimatedTotal <= totalBudget;

  return (
    <div
      className="fixed inset-0 z-50 bg-[#0F172A]/60 backdrop-blur-xs flex justify-end animate-fadeIn"
      onClick={onClose}
    >
      <aside
        className="w-full max-w-md bg-white h-full shadow-2xl border-l border-[#E2E8F0] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="p-5 border-b border-[#E2E8F0] bg-[#FAF9F6] flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-[#FFF1F2] border border-[#FFE4E6] flex items-center justify-center text-[#b90538]">
              <Heart className="w-4 h-4 fill-[#b90538]" />
            </div>
            <div>
              <h2 className="font-playfair text-lg font-bold text-[#0F172A]">
                My Shortlist ({shortlistedVendors.length})
              </h2>
              <p className="text-[11px] text-slate-500">
                Compare favorites &amp; estimate total cost
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-white border border-[#E2E8F0] hover:bg-slate-100 flex items-center justify-center text-[#0F172A]"
            aria-label="Close shortlist"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* List Body */}
        <div className="flex-1 overflow-y-auto p-5 space-y-3">
          {shortlistedVendors.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center py-12 space-y-3">
              <div className="w-14 h-14 rounded-full bg-[#FFF1F2] text-[#b90538] flex items-center justify-center">
                <Heart className="w-6 h-6" />
              </div>
              <h3 className="font-playfair text-lg font-bold text-[#0F172A]">
                No Saved Favorites Yet
              </h3>
              <p className="text-xs text-slate-500 max-w-xs leading-relaxed">
                Tap the heart icon on any venue, caterer, photographer, or decorator to compare prices side-by-side here.
              </p>
            </div>
          ) : (
            shortlistedVendors.map((vendor) => {
              const isPerPlate =
                vendor.category === 'Catering & Food Services' &&
                vendor.basePrice < 5000;
              return (
                <div
                  key={vendor.id}
                  className="p-3.5 rounded-2xl border border-[#E2E8F0] bg-white hover:border-[#b90538]/40 transition-colors space-y-3"
                >
                  <div className="flex gap-3">
                    <img
                      src={vendor.image}
                      alt={vendor.name}
                      onError={(e) => {
                        (e.target as HTMLImageElement).src =
                          'data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="120" height="80" viewBox="0 0 120 80"><rect width="120" height="80" fill="%23FFF1F2"/></svg>';
                      }}
                      className="w-20 h-16 rounded-xl object-cover shrink-0 bg-slate-100"
                    />
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-2">
                        <h4
                          onClick={() => {
                            onSelectVendor(vendor);
                            onClose();
                          }}
                          className="font-playfair text-sm font-bold text-[#0F172A] hover:text-[#b90538] cursor-pointer line-clamp-1"
                        >
                          {vendor.name}
                        </h4>
                        <button
                          onClick={() => onRemove(vendor.id)}
                          className="text-slate-400 hover:text-rose-600 p-1 rounded-lg hover:bg-rose-50 transition-colors shrink-0"
                          title="Remove from shortlist"
                          aria-label={`Remove ${vendor.name}`}
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                      <div className="flex items-center gap-2 text-[11px] text-slate-500 mt-0.5">
                        <span className="inline-flex items-center gap-0.5">
                          <MapPin className="w-3 h-3 text-[#b90538]" />
                          {vendor.city}
                        </span>
                        <span>·</span>
                        <span className="inline-flex items-center gap-0.5">
                          <Star className="w-3 h-3 fill-[#EAB308] text-[#EAB308]" />
                          {vendor.rating.toFixed(2)}
                        </span>
                      </div>
                      <div className="text-[11px] text-slate-500 truncate mt-0.5">
                        {vendor.category}
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center justify-between pt-2.5 border-t border-[#F1F5F9]">
                    <div>
                      <div className="text-sm font-bold text-[#0F172A] tabular-nums">
                        {formatINR(vendor.basePrice)}
                        {isPerPlate && (
                          <span className="text-[10px] font-medium text-slate-500">
                            {' '}
                            / plate
                          </span>
                        )}
                      </div>
                      {isPerPlate && (
                        <span className="text-[10px] text-slate-500">
                          Est. {formatINR(estimateItemCost(vendor))} for 300 guests
                        </span>
                      )}
                    </div>

                    <button
                      onClick={() => {
                        onRequestBooking(vendor);
                        onClose();
                      }}
                      className="px-3 py-1.5 bg-[#b90538] hover:bg-[#92002a] text-white text-xs font-bold rounded-xl transition-colors flex items-center gap-1"
                    >
                      <Sparkles className="w-3 h-3 text-[#ffdcc3]" />
                      <span>Book / Add</span>
                    </button>
                  </div>
                </div>
              );
            })
          )}
        </div>

        {/* Footer Summary */}
        {shortlistedVendors.length > 0 && (
          <div className="p-5 border-t border-[#E2E8F0] bg-[#FAF9F6] space-y-3">
            <div className="space-y-1.5 text-xs">
              <div className="flex items-center justify-between">
                <span className="text-slate-600 font-medium">
                  Estimated Shortlist Total
                </span>
                <strong className="text-base font-bold text-[#0F172A] tabular-nums">
                  {formatINR(estimatedTotal)}
                </strong>
              </div>
              <div className="flex items-center justify-between text-[11px]">
                <span className="text-slate-500">Your Planned Budget</span>
                <span className="font-semibold text-slate-700 tabular-nums">
                  {formatINR(totalBudget)}
                </span>
              </div>
              <div
                className={`text-[11px] font-semibold ${
                  withinBudget ? 'text-[#047857]' : 'text-[#b90538]'
                }`}
              >
                {withinBudget
                  ? `${formatINR(totalBudget - estimatedTotal)} under your planned budget`
                  : `${formatINR(estimatedTotal - totalBudget)} over your planned budget`}
              </div>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={onClearAll}
                className="px-3 py-2 border border-[#E2E8F0] bg-white hover:bg-rose-50 hover:text-rose-700 hover:border-rose-200 text-xs font-semibold text-slate-600 rounded-xl transition-colors"
              >
                Clear All
              </button>
              <button
                onClick={onClose}
                className="flex-1 py-2 bg-[#0F172A] hover:bg-slate-800 text-white text-xs font-bold rounded-xl transition-colors"
              >
                Keep Browsing
              </button>
            </div>
          </div>
        )}
      </aside>
    </div>
  );
};
