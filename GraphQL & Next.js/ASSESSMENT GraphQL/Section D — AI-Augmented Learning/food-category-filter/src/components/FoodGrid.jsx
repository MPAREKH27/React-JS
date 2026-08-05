import React, { useState } from 'react';
import { FoodItem } from '../types';
import {
  Star,
  Clock,
  Flame,
  Leaf,
  Sparkles,
  Search,
  SlidersHorizontal,
  Plus,
  Eye,
  Check,
  X
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface FoodGridProps {
  items: FoodItem[];
  selectedCategory: string;
}

export const FoodGrid: React.FC<FoodGridProps> = ({ items, selectedCategory }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [vegetarianOnly, setVegetarianOnly] = useState(false);
  const [sortBy, setSortBy] = useState<'featured' | 'price-asc' | 'price-desc' | 'rating'>('featured');
  const [activeItemModal, setActiveItemModal] = useState<FoodItem | null>(null);
  const [addedItems, setAddedItems] = useState<Record<string, number>>({});

  // Real-time Filtering
  const filtered = items.filter((item) => {
    // 1. Category match
    const categoryMatch =
      selectedCategory === 'All' ||
      item.category.toLowerCase() === selectedCategory.toLowerCase();

    // 2. Search query match
    const queryMatch =
      item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.tags.some((tag) => tag.toLowerCase().includes(searchQuery.toLowerCase()));

    // 3. Vegetarian toggle
    const vegMatch = !vegetarianOnly || item.isVegetarian === true;

    return categoryMatch && queryMatch && vegMatch;
  });

  // Sorting logic
  const sorted = [...filtered].sort((a, b) => {
    if (sortBy === 'price-asc') return a.price - b.price;
    if (sortBy === 'price-desc') return b.price - a.price;
    if (sortBy === 'rating') return b.rating - a.rating;
    return 0; // default featured order
  });

  const handleAddToCart = (id: string, name: string) => {
    setAddedItems((prev) => ({
      ...prev,
      [id]: (prev[id] || 0) + 1,
    }));
  };

  return (
    <div className="w-full mt-4 mb-12">
      {/* Search and Secondary Filter Bar */}
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 mb-6 bg-white p-3 rounded-2xl border border-stone-200 shadow-2xs">
        {/* Search Input */}
        <div className="relative flex-1">
          <Search className="w-4 h-4 text-stone-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder={`Search ${selectedCategory === 'All' ? 'all foods' : selectedCategory}...`}
            className="w-full pl-10 pr-8 py-2 bg-stone-50 border border-stone-200 rounded-xl text-sm text-stone-800 placeholder-stone-400 focus:outline-none focus:ring-2 focus:ring-amber-500 focus:bg-white transition-all"
          />
          {searchQuery && (
            <button
              onClick={() => setSearchQuery('')}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-stone-400 hover:text-stone-600 cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>

        <div className="flex items-center gap-2 flex-wrap">
          {/* Vegetarian Toggle */}
          <button
            onClick={() => setVegetarianOnly(!vegetarianOnly)}
            className={`
              inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold border transition-all cursor-pointer
              ${
                vegetarianOnly
                  ? 'bg-emerald-50 text-emerald-700 border-emerald-300 ring-2 ring-emerald-500/20'
                  : 'bg-stone-50 text-stone-600 border-stone-200 hover:bg-stone-100'
              }
            `}
          >
            <Leaf className={`w-3.5 h-3.5 ${vegetarianOnly ? 'text-emerald-600' : 'text-stone-400'}`} />
            Veg Only
          </button>

          {/* Sort Selector */}
          <div className="flex items-center gap-1.5 bg-stone-50 border border-stone-200 rounded-xl px-2.5 py-1.5 text-xs">
            <SlidersHorizontal className="w-3.5 h-3.5 text-stone-500" />
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as any)}
              className="bg-transparent text-stone-700 font-medium focus:outline-none cursor-pointer"
            >
              <option value="featured">Sort: Featured</option>
              <option value="rating">Top Rated</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
            </select>
          </div>
        </div>
      </div>

      {/* Real-time Category Items Summary Header */}
      <div className="flex items-center justify-between mb-4 px-1">
        <h2 className="text-xl font-bold text-stone-900 flex items-center gap-2">
          <span>{selectedCategory} Menu</span>
          <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-amber-100 text-amber-800 border border-amber-200/80">
            {sorted.length} {sorted.length === 1 ? 'item' : 'items'}
          </span>
        </h2>
        {selectedCategory !== 'All' && (
          <span className="text-xs text-stone-500 font-medium">
            Filtering from hardcoded dataset by category
          </span>
        )}
      </div>

      {/* Empty State when no items match filter */}
      {sorted.length === 0 && (
        <div className="text-center py-16 px-4 bg-white rounded-2xl border border-dashed border-stone-300 my-4">
          <div className="w-12 h-12 rounded-full bg-amber-50 text-amber-600 flex items-center justify-center mx-auto mb-3">
            <Search className="w-6 h-6" />
          </div>
          <h3 className="text-base font-bold text-stone-800 mb-1">No matching food items found</h3>
          <p className="text-sm text-stone-500 max-w-sm mx-auto mb-4">
            Try resetting your search query or selecting a different category chip above.
          </p>
          <button
            onClick={() => {
              setSearchQuery('');
              setVegetarianOnly(false);
            }}
            className="px-4 py-2 bg-stone-900 text-white text-xs font-medium rounded-xl hover:bg-stone-800 transition-colors cursor-pointer"
          >
            Clear Filters
          </button>
        </div>
      )}

      {/* Food Items Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        <AnimatePresence mode="popLayout">
          {sorted.map((item) => {
            const count = addedItems[item.id] || 0;

            return (
              <motion.div
                key={item.id}
                layout
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.2 }}
                className="group bg-white rounded-2xl border border-stone-200/90 shadow-2xs hover:shadow-xl hover:border-amber-300 transition-all duration-300 flex flex-col overflow-hidden"
              >
                {/* Image Container */}
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-stone-100">
                  <img
                    src={item.image}
                    alt={item.name}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    loading="lazy"
                  />

                  {/* Top Badges */}
                  <div className="absolute top-3 left-3 flex flex-wrap gap-1.5 z-10">
                    <span className="px-2.5 py-1 rounded-full text-xs font-bold bg-white/95 text-stone-800 shadow-xs border border-stone-200/80 backdrop-blur-xs">
                      {item.category}
                    </span>
                    {item.isPopular && (
                      <span className="px-2.5 py-1 rounded-full text-xs font-bold bg-amber-500 text-white shadow-xs flex items-center gap-1">
                        <Sparkles className="w-3 h-3" /> Popular
                      </span>
                    )}
                    {item.isVegetarian && (
                      <span className="p-1 rounded-full bg-emerald-500 text-white shadow-xs" title="Vegetarian">
                        <Leaf className="w-3.5 h-3.5" />
                      </span>
                    )}
                  </div>

                  {/* Quick View Button on Image */}
                  <button
                    onClick={() => setActiveItemModal(item)}
                    className="absolute top-3 right-3 p-2 rounded-full bg-white/90 text-stone-700 hover:text-stone-900 hover:bg-white shadow-md transition-all cursor-pointer opacity-90 hover:scale-110"
                    title="Quick Details"
                  >
                    <Eye className="w-4 h-4" />
                  </button>

                  {/* Price Tag Overlay */}
                  <div className="absolute bottom-3 right-3 px-3 py-1 rounded-xl bg-stone-900/90 text-white font-black text-sm backdrop-blur-xs shadow-md">
                    ${item.price.toFixed(2)}
                  </div>
                </div>

                {/* Card Content */}
                <div className="p-5 flex-1 flex flex-col justify-between">
                  <div>
                    {/* Title & Rating */}
                    <div className="flex items-start justify-between gap-2 mb-1.5">
                      <h3 className="font-bold text-stone-900 text-base group-hover:text-amber-600 transition-colors line-clamp-1">
                        {item.name}
                      </h3>
                      <div className="flex items-center gap-1 text-xs font-bold text-amber-700 bg-amber-50 px-2 py-0.5 rounded-md border border-amber-200/60 flex-shrink-0">
                        <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-500" />
                        <span>{item.rating}</span>
                      </div>
                    </div>

                    {/* Description */}
                    <p className="text-stone-500 text-xs line-clamp-2 mb-3 leading-relaxed">
                      {item.description}
                    </p>

                    {/* Tags */}
                    <div className="flex flex-wrap gap-1.5 mb-4">
                      {item.tags.map((tag, idx) => (
                        <span
                          key={idx}
                          className="px-2 py-0.5 bg-stone-100 text-stone-600 text-[11px] font-medium rounded-md border border-stone-200/60"
                        >
                          #{tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Meta Details & Add Button */}
                  <div className="pt-3 border-t border-stone-100 flex items-center justify-between text-xs text-stone-500">
                    <div className="flex items-center gap-3">
                      <span className="flex items-center gap-1">
                        <Clock className="w-3.5 h-3.5 text-stone-400" />
                        {item.prepTime}
                      </span>
                      <span className="flex items-center gap-1">
                        <Flame className="w-3.5 h-3.5 text-amber-500" />
                        {item.calories} kcal
                      </span>
                    </div>

                    <button
                      onClick={() => handleAddToCart(item.id, item.name)}
                      className={`
                        inline-flex items-center gap-1 px-3 py-1.5 rounded-xl font-bold text-xs transition-all cursor-pointer focus:outline-none focus:ring-2 focus:ring-amber-500
                        ${
                          count > 0
                            ? 'bg-emerald-600 text-white shadow-xs hover:bg-emerald-700'
                            : 'bg-stone-900 text-white hover:bg-amber-600 shadow-xs'
                        }
                      `}
                    >
                      {count > 0 ? (
                        <>
                          <Check className="w-3.5 h-3.5" /> Added ({count})
                        </>
                      ) : (
                        <>
                          <Plus className="w-3.5 h-3.5" /> Add
                        </>
                      )}
                    </button>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </AnimatePresence>
      </div>

      {/* Quick View Modal */}
      {activeItemModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs">
          <div className="bg-white rounded-3xl max-w-lg w-full overflow-hidden shadow-2xl border border-stone-200 animate-in fade-in zoom-in-95 duration-200">
            <div className="relative aspect-video w-full bg-stone-100">
              <img
                src={activeItemModal.image}
                alt={activeItemModal.name}
                className="w-full h-full object-cover"
              />
              <button
                onClick={() => setActiveItemModal(null)}
                className="absolute top-4 right-4 p-2 rounded-full bg-black/60 text-white hover:bg-black transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
              <div className="absolute bottom-4 left-4 px-3 py-1 rounded-xl bg-amber-500 text-white text-xs font-bold uppercase tracking-wider">
                {activeItemModal.category}
              </div>
            </div>

            <div className="p-6">
              <div className="flex items-start justify-between gap-2 mb-2">
                <h3 className="text-xl font-black text-stone-900">{activeItemModal.name}</h3>
                <span className="text-lg font-black text-amber-600">
                  ${activeItemModal.price.toFixed(2)}
                </span>
              </div>

              <div className="flex items-center gap-3 text-xs text-stone-500 mb-4">
                <span className="flex items-center gap-1 text-amber-600 font-bold">
                  <Star className="w-4 h-4 fill-amber-400 text-amber-500" />
                  {activeItemModal.rating} ({activeItemModal.reviewsCount} reviews)
                </span>
                <span>•</span>
                <span className="flex items-center gap-1">
                  <Clock className="w-3.5 h-3.5" /> {activeItemModal.prepTime}
                </span>
                <span>•</span>
                <span className="flex items-center gap-1">
                  <Flame className="w-3.5 h-3.5 text-amber-500" /> {activeItemModal.calories} Calories
                </span>
              </div>

              <p className="text-stone-600 text-sm mb-6 leading-relaxed">
                {activeItemModal.description}
              </p>

              <div className="flex items-center justify-between pt-4 border-t border-stone-100">
                <div className="text-xs text-stone-500">
                  Filtered via GraphQL Category: <strong className="text-stone-800">{activeItemModal.category}</strong>
                </div>

                <button
                  onClick={() => {
                    handleAddToCart(activeItemModal.id, activeItemModal.name);
                    setActiveItemModal(null);
                  }}
                  className="px-5 py-2.5 bg-amber-600 hover:bg-amber-700 text-white font-bold text-sm rounded-xl shadow-md transition-colors cursor-pointer"
                >
                  Order for ${activeItemModal.price.toFixed(2)}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
