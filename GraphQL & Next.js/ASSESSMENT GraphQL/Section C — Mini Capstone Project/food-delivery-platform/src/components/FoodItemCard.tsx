import React, { useState } from "react";
import { MenuItem } from "../types";
import { useAppDispatch } from "../store";
import { addToCart } from "../store/cartSlice";
import { ShoppingBag, Star, Flame, Clock, Leaf, Check, Plus, Info } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

interface FoodItemCardProps {
  item?: MenuItem;
  loading?: boolean;
  error?: string | null;
  onSelectAI?: (item: MenuItem) => void;
}

export const FoodItemCard: React.FC<FoodItemCardProps> = ({
  item,
  loading = false,
  error = null,
  onSelectAI,
}) => {
  const dispatch = useAppDispatch();
  const [added, setAdded] = useState(false);
  const [showDetails, setShowDetails] = useState(false);

  // 1. Loading Skeleton State
  if (loading) {
    return (
      <div id="food-card-skeleton" className="bg-white rounded-2xl border border-stone-200 overflow-hidden shadow-xs animate-pulse">
        <div className="h-48 bg-stone-200 w-full" />
        <div className="p-5 space-y-3">
          <div className="flex justify-between items-center">
            <div className="h-5 bg-stone-200 rounded-md w-3/4" />
            <div className="h-5 bg-stone-200 rounded-full w-12" />
          </div>
          <div className="h-4 bg-stone-100 rounded-md w-full" />
          <div className="h-4 bg-stone-100 rounded-md w-2/3" />
          <div className="pt-3 flex justify-between items-center">
            <div className="h-7 bg-stone-200 rounded-md w-20" />
            <div className="h-10 bg-stone-200 rounded-xl w-28" />
          </div>
        </div>
      </div>
    );
  }

  // 2. Error State
  if (error) {
    return (
      <div id="food-card-error" className="bg-red-50 rounded-2xl border border-red-200 p-6 text-center text-red-700">
        <p className="font-semibold text-sm mb-1">Failed to load item</p>
        <p className="text-xs text-red-500">{error}</p>
      </div>
    );
  }

  if (!item) return null;

  const handleAddToCart = (e: React.MouseEvent) => {
    e.stopPropagation();
    dispatch(addToCart({ menuItem: item, quantity: 1 }));
    setAdded(true);
    setTimeout(() => setAdded(false), 1400);
  };

  return (
    <>
      <motion.div
        id={`food-item-card-${item.id}`}
        whileHover={{ y: -4 }}
        transition={{ duration: 0.2 }}
        className="bg-white rounded-2xl border border-stone-200/90 overflow-hidden shadow-xs hover:shadow-md transition-all flex flex-col justify-between group"
      >
        <div>
          {/* Item Image & Badge Container */}
          <div className="relative h-48 w-full overflow-hidden bg-stone-100 cursor-pointer" onClick={() => setShowDetails(true)}>
            <img
              src={item.image}
              alt={item.name}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              loading="lazy"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/10 opacity-60 group-hover:opacity-40 transition-opacity" />

            {/* Badges */}
            <div className="absolute top-3 left-3 flex flex-wrap gap-1.5 z-10">
              {item.isPopular && (
                <span className="bg-amber-500 text-white font-semibold text-[11px] px-2.5 py-0.5 rounded-full shadow-xs tracking-wide">
                  Popular
                </span>
              )}
              {item.isVegetarian && (
                <span className="bg-emerald-600 text-white font-medium text-[11px] px-2.5 py-0.5 rounded-full shadow-xs flex items-center gap-1">
                  <Leaf className="w-3 h-3" /> Veg
                </span>
              )}
              {item.isSpicy && (
                <span className="bg-rose-600 text-white font-medium text-[11px] px-2.5 py-0.5 rounded-full shadow-xs flex items-center gap-1">
                  <Flame className="w-3 h-3" /> Spicy
                </span>
              )}
            </div>

            {/* Rating badge */}
            <div className="absolute top-3 right-3 bg-white/95 backdrop-blur-md px-2.5 py-1 rounded-full text-xs font-bold text-stone-800 flex items-center gap-1 shadow-xs">
              <Star className="w-3.5 h-3.5 text-amber-500 fill-amber-500" />
              <span>{item.rating}</span>
            </div>

            {/* Prep Time & Calorie Overlay */}
            <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between text-white text-xs font-medium">
              <span className="flex items-center gap-1 bg-black/40 backdrop-blur-md px-2 py-0.5 rounded-md">
                <Clock className="w-3 h-3 text-stone-300" /> {item.prepTime}
              </span>
              <span className="flex items-center gap-1 bg-black/40 backdrop-blur-md px-2 py-0.5 rounded-md">
                <Flame className="w-3 h-3 text-orange-400" /> {item.calories} kcal
              </span>
            </div>
          </div>

          {/* Content Body */}
          <div className="p-5">
            <div className="flex justify-between items-start gap-2 mb-1.5">
              <h3
                onClick={() => setShowDetails(true)}
                className="font-bold text-stone-900 text-base leading-snug group-hover:text-emerald-700 transition-colors cursor-pointer"
              >
                {item.name}
              </h3>
            </div>

            <p className="text-stone-600 text-xs line-clamp-2 leading-relaxed mb-3">
              {item.description}
            </p>

            {/* Tags list */}
            <div className="flex flex-wrap gap-1 mb-4">
              {item.tags.map((tag) => (
                <span
                  key={tag}
                  className="bg-stone-100 text-stone-600 text-[10px] font-medium px-2 py-0.5 rounded-md"
                >
                  #{tag}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Footer Action Bar */}
        <div className="px-5 pb-5 pt-0 flex items-center justify-between border-t border-stone-100 mt-auto">
          <div>
            <span className="text-xs text-stone-500 block font-medium">Price</span>
            <span className="text-lg font-black text-stone-900">${item.price.toFixed(2)}</span>
          </div>

          <div className="flex items-center gap-2">
            <button
              id={`food-card-info-btn-${item.id}`}
              onClick={() => setShowDetails(true)}
              className="p-2 text-stone-400 hover:text-stone-700 hover:bg-stone-100 rounded-xl transition-colors"
              title="View full detail & AI nutritional breakdown"
            >
              <Info className="w-4 h-4" />
            </button>

            <button
              id={`add-to-cart-btn-${item.id}`}
              onClick={handleAddToCart}
              className={`px-4 py-2.5 rounded-xl font-bold text-xs flex items-center gap-1.5 transition-all shadow-xs active:scale-95 ${
                added
                  ? "bg-emerald-600 text-white"
                  : "bg-emerald-700 hover:bg-emerald-800 text-white"
              }`}
            >
              {added ? (
                <>
                  <Check className="w-4 h-4" /> Added
                </>
              ) : (
                <>
                  <Plus className="w-4 h-4" /> Add to Cart
                </>
              )}
            </button>
          </div>
        </div>
      </motion.div>

      {/* Item Detail Modal */}
      <AnimatePresence>
        {showDetails && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="bg-white rounded-3xl max-w-lg w-full overflow-hidden shadow-2xl border border-stone-200"
            >
              <div className="relative h-56 bg-stone-100">
                <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                <button
                  onClick={() => setShowDetails(false)}
                  className="absolute top-4 right-4 bg-black/60 text-white w-8 h-8 rounded-full flex items-center justify-center text-lg font-bold hover:bg-black transition-colors"
                >
                  ✕
                </button>
              </div>
              <div className="p-6">
                <div className="flex justify-between items-start mb-2">
                  <h2 className="text-xl font-bold text-stone-900">{item.name}</h2>
                  <span className="text-xl font-black text-emerald-700">${item.price.toFixed(2)}</span>
                </div>
                <p className="text-stone-600 text-sm mb-4">{item.description}</p>

                <div className="grid grid-cols-3 gap-3 bg-stone-50 p-3.5 rounded-2xl mb-4 text-center">
                  <div>
                    <span className="text-[11px] text-stone-400 block font-medium">Calories</span>
                    <span className="text-stone-800 font-bold text-sm">{item.calories} kcal</span>
                  </div>
                  <div>
                    <span className="text-[11px] text-stone-400 block font-medium">Est. Prep</span>
                    <span className="text-stone-800 font-bold text-sm">{item.prepTime}</span>
                  </div>
                  <div>
                    <span className="text-[11px] text-stone-400 block font-medium">Rating</span>
                    <span className="text-amber-600 font-bold text-sm flex items-center justify-center gap-1">
                      <Star className="w-3.5 h-3.5 fill-amber-500 text-amber-500" /> {item.rating}
                    </span>
                  </div>
                </div>

                <div className="flex gap-3 pt-2">
                  <button
                    onClick={(e) => {
                      handleAddToCart(e);
                      setShowDetails(false);
                    }}
                    className="flex-1 bg-emerald-700 hover:bg-emerald-800 text-white font-bold py-3 rounded-xl text-sm flex items-center justify-center gap-2"
                  >
                    <ShoppingBag className="w-4 h-4" /> Add to Order (${item.price.toFixed(2)})
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
};
