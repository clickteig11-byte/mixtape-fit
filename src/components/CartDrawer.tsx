import React, { useState } from 'react';
import { Check, Minus, Plus, ShoppingBag, Sparkles, Trash2, X } from 'lucide-react';
import { GarmentSize, ThemePalette } from '../data/mixtapeData';

export interface BagLineItem {
  id: string;
  garmentId: string;
  name: string;
  colorway: string;
  size: GarmentSize;
  price: number;
  qty: number;
  image: string;
}

interface CartDrawerProps {
  open: boolean;
  items: BagLineItem[];
  theme: ThemePalette;
  onClose: () => void;
  onUpdateQty: (id: string, delta: number) => void;
  onRemove: (id: string) => void;
  onClear: () => void;
  onBrowseDrops: () => void;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({
  open,
  items,
  theme,
  onClose,
  onUpdateQty,
  onRemove,
  onClear,
  onBrowseDrops,
}) => {
  const [checkedOut, setCheckedOut] = useState(false);

  if (!open) return null;

  const subtotal = items.reduce((sum, item) => sum + item.price * item.qty, 0);
  const totalCount = items.reduce((sum, item) => sum + item.qty, 0);
  const freeShippingThreshold = 150;
  const shippingProgress = Math.min(100, Math.round((subtotal / freeShippingThreshold) * 100));
  const qualifiesFreeShipping = subtotal >= freeShippingThreshold;

  const handleCheckout = () => {
    setCheckedOut(true);
    setTimeout(() => {
      onClear();
    }, 350);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-label="Your MIXTAPE Bag"
    >
      {/* Backdrop */}
      <button
        type="button"
        aria-label="Close bag"
        onClick={() => {
          setCheckedOut(false);
          onClose();
        }}
        className="fixed inset-0 bg-[#111111]/35 backdrop-blur-sm transition-opacity"
      />

      {/* Drawer Panel */}
      <aside className="relative z-10 w-full max-w-md h-full bg-[#FFFDF8] text-[#111111] shadow-2xl border-l border-black/10 flex flex-col">
        {/* Header */}
        <div className="px-6 py-5 border-b border-black/[0.08] flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div
              className="w-9 h-9 rounded-full flex items-center justify-center text-white"
              style={{ backgroundColor: theme.accentHex }}
            >
              <ShoppingBag className="w-4 h-4 stroke-[2.3]" />
            </div>
            <div>
              <h2 className="font-fredoka font-bold text-xl leading-none tracking-tight">
                YOUR ROTATION BAG
              </h2>
              <p className="text-xs font-semibold text-[#111111]/60 mt-1 tabular-nums">
                {totalCount} {totalCount === 1 ? 'piece' : 'pieces'} queued · Drop 04
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => {
              setCheckedOut(false);
              onClose();
            }}
            aria-label="Close bag drawer"
            className="w-9 h-9 rounded-full bg-black/[0.05] hover:bg-black/[0.1] flex items-center justify-center transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Free Shipping Bar */}
        <div className="px-6 py-3.5 bg-black/[0.025] border-b border-black/[0.06]">
          <div className="flex items-center justify-between text-xs font-bold mb-2">
            <span>
              {qualifiesFreeShipping
                ? 'Express Studio Shipping Unlocked!'
                : `$${freeShippingThreshold - subtotal} away from Free Express Shipping`}
            </span>
            <span className="tabular-nums text-[#111111]/60">{shippingProgress}%</span>
          </div>
          <div className="h-1.5 w-full rounded-full bg-black/[0.08] overflow-hidden">
            <div
              className="h-full rounded-full transition-all duration-300"
              style={{
                width: `${shippingProgress}%`,
                backgroundColor: theme.accentHex,
              }}
            />
          </div>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto px-6 py-5 space-y-4">
          {checkedOut ? (
            <div className="h-full flex flex-col items-center justify-center text-center py-12 px-4">
              <div
                className="w-16 h-16 rounded-full flex items-center justify-center text-white mb-4 shadow-lg"
                style={{ backgroundColor: theme.accentHex }}
              >
                <Check className="w-8 h-8 stroke-[2.8]" />
              </div>
              <h3 className="font-fredoka font-bold text-2xl">ROTATION LOCKED IN!</h3>
              <p className="text-sm text-[#111111]/70 mt-2 max-w-[30ch]">
                Order #MXT-0482 is staged for studio dispatch. Keep mixing Drop 04 looks anytime.
              </p>
              <button
                type="button"
                onClick={() => {
                  setCheckedOut(false);
                  onClose();
                }}
                className="mt-6 px-6 py-2.5 rounded-full bg-[#111111] text-white text-xs font-extrabold tracking-wider"
              >
                BACK TO FIT STUDIO
              </button>
            </div>
          ) : items.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center py-12 px-4">
              <Sparkles className="w-10 h-10 text-[#111111]/30 mb-3" />
              <h3 className="font-fredoka font-bold text-xl">YOUR BAG IS EMPTY</h3>
              <p className="text-sm text-[#111111]/65 mt-1.5 max-w-[28ch]">
                Try on a silhouette in the dock above or add any Drop 04 garment below.
              </p>
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onBrowseDrops();
                }}
                style={{ backgroundColor: theme.accentHex }}
                className="mt-5 px-6 py-2.5 rounded-full text-white text-xs font-extrabold tracking-wider"
              >
                SHOP ACTIVE ROTATION
              </button>
            </div>
          ) : (
            items.map((item) => (
              <div
                key={item.id}
                className="flex gap-4 p-3.5 rounded-2xl bg-white border border-black/[0.07] shadow-sm"
              >
                <div
                  className="w-20 h-20 rounded-xl shrink-0 flex items-center justify-center p-2"
                  style={{ backgroundColor: theme.cardStageHex }}
                >
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-full h-full object-contain"
                  />
                </div>
                <div className="flex-1 min-w-0 flex flex-col justify-between">
                  <div className="flex items-start justify-between gap-2">
                    <div className="min-w-0">
                      <h4 className="font-bold text-sm leading-tight truncate">{item.name}</h4>
                      <p className="text-xs font-semibold text-[#111111]/55 mt-0.5">
                        {item.colorway} · Size {item.size}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => onRemove(item.id)}
                      aria-label={`Remove ${item.name}`}
                      className="text-[#111111]/35 hover:text-[#111111] p-1 transition-colors"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>

                  <div className="flex items-center justify-between mt-3">
                    <div className="inline-flex items-center rounded-full border border-black/10 bg-black/[0.03] px-1 py-0.5">
                      <button
                        type="button"
                        onClick={() => onUpdateQty(item.id, -1)}
                        aria-label={`Decrease quantity of ${item.name}`}
                        className="w-6 h-6 rounded-full flex items-center justify-center hover:bg-white transition-colors"
                      >
                        <Minus className="w-3 h-3" />
                      </button>
                      <span className="px-2.5 text-xs font-extrabold tabular-nums">
                        {item.qty}
                      </span>
                      <button
                        type="button"
                        onClick={() => onUpdateQty(item.id, 1)}
                        aria-label={`Increase quantity of ${item.name}`}
                        className="w-6 h-6 rounded-full flex items-center justify-center hover:bg-white transition-colors"
                      >
                        <Plus className="w-3 h-3" />
                      </button>
                    </div>
                    <span className="font-extrabold text-sm tabular-nums">
                      ${item.price * item.qty}
                    </span>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Footer */}
        {items.length > 0 && !checkedOut && (
          <div className="p-6 border-t border-black/[0.08] bg-white space-y-4">
            <div className="space-y-1.5 text-sm">
              <div className="flex justify-between text-[#111111]/65 font-semibold">
                <span>Shipping</span>
                <span>{qualifiesFreeShipping ? 'FREE STUDIO EXPRESS' : '$12'}</span>
              </div>
              <div className="flex justify-between text-base font-extrabold">
                <span>Subtotal</span>
                <span className="tabular-nums">${subtotal}</span>
              </div>
            </div>

            <button
              type="button"
              onClick={handleCheckout}
              style={{
                backgroundColor: theme.accentHex,
                color: theme.accentTextHex,
              }}
              className="w-full py-3.5 rounded-full font-extrabold text-sm tracking-wider shadow-md hover:brightness-95 active:scale-[0.99] transition-all"
            >
              CHECKOUT ROTATION — ${qualifiesFreeShipping ? subtotal : subtotal + 12}
            </button>
          </div>
        )}
      </aside>
    </div>
  );
};
