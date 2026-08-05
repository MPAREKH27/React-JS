import React, { useState } from 'react';
import { FoodItemCardProps } from '../types';
import { ShoppingBag, Check, Ban, Tag } from 'lucide-react';

export const FoodItemCard: React.FC<FoodItemCardProps> = ({
  name,
  price,
  category,
  isAvailable,
}) => {
  // useState to manage boolean isInCart flag per card instance
  // Defaults to false and toggles to true when user clicks 'Add to Cart'
  const [isInCart, setIsInCart] = useState<boolean>(false);

  const handleAddToCart = () => {
    if (isAvailable && !isInCart) {
      setIsInCart(true);
    }
  };

  return (
    <div
      id={`food-card-${name.toLowerCase().replace(/\s+/g, '-')}`}
      className={`relative flex flex-col justify-between rounded-xl border p-5 transition-all duration-200 shadow-sm ${
        !isAvailable
          ? 'bg-slate-50 border-slate-200 opacity-80'
          : isInCart
          ? 'bg-emerald-50/40 border-emerald-200 ring-1 ring-emerald-300'
          : 'bg-white border-slate-200 hover:border-slate-300 hover:shadow-md'
      }`}
    >
      {/* Category Badge & Availability Tag */}
      <div>
        <div className="flex items-center justify-between mb-3">
          <span className="inline-flex items-center gap-1 text-xs font-semibold uppercase tracking-wider text-slate-500 bg-slate-100 px-2.5 py-1 rounded-md">
            <Tag className="w-3 h-3 text-slate-400" />
            {category}
          </span>
          <span
            className={`text-xs font-medium px-2 py-0.5 rounded-full ${
              isAvailable
                ? 'bg-emerald-100 text-emerald-800'
                : 'bg-amber-100 text-amber-800'
            }`}
          >
            {isAvailable ? 'Available' : 'Out of Stock'}
          </span>
        </div>

        {/* Item Name & Price */}
        <h3 className="text-lg font-bold text-slate-900 mb-1">{name}</h3>
        <p className="text-2xl font-extrabold text-slate-800 mb-4">
          ${price.toFixed(2)}
        </p>
      </div>

      {/* Cart Action Button / Label */}
      <div className="pt-2 border-t border-slate-100">
        {isInCart ? (
          <div className="flex items-center justify-between bg-emerald-600 text-white text-sm font-semibold py-2.5 px-4 rounded-lg shadow-sm">
            <span className="flex items-center gap-2">
              <Check className="w-4 h-4" /> Added
            </span>
            <span className="text-emerald-100 font-bold">›</span>
          </div>
        ) : (
          <button
            id={`btn-add-${name.toLowerCase().replace(/\s+/g, '-')}`}
            onClick={handleAddToCart}
            disabled={!isAvailable}
            className={`w-full flex items-center justify-center gap-2 text-sm font-semibold py-2.5 px-4 rounded-lg transition-colors ${
              !isAvailable
                ? 'bg-slate-200 text-slate-400 cursor-not-allowed border border-slate-300'
                : 'bg-slate-900 text-white hover:bg-slate-800 active:bg-slate-900 shadow-sm'
            }`}
          >
            {!isAvailable ? (
              <>
                <Ban className="w-4 h-4" />
                Unavailable
              </>
            ) : (
              <>
                <ShoppingBag className="w-4 h-4" />
                Add to Cart
              </>
            )}
          </button>
        )}
      </div>
    </div>
  );
};
