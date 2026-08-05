import React from 'react';
import { Category } from '../types';
import {
  Utensils,
  Beef,
  Pizza,
  Fish,
  Sandwich,
  Salad,
  IceCream,
  CupSoda,
  Sparkles,
  Layers
} from 'lucide-react';

interface CategoryChipsProps {
  categories: Category[];
  selectedCategory: string;
  onSelectCategory: (categoryName: string) => void;
  totalFilteredCount: number;
}

const getCategoryIcon = (iconName: string, name: string) => {
  const iconProps = { className: "w-4 h-4 transition-transform group-hover:scale-110" };
  const lowerName = name.toLowerCase();

  if (iconName === 'Beef' || lowerName.includes('burger')) return <Beef {...iconProps} />;
  if (iconName === 'Pizza' || lowerName.includes('pizza')) return <Pizza {...iconProps} />;
  if (iconName === 'Fish' || lowerName.includes('sushi')) return <Fish {...iconProps} />;
  if (iconName === 'Sandwich' || lowerName.includes('taco')) return <Sandwich {...iconProps} />;
  if (iconName === 'Salad' || lowerName.includes('salad')) return <Salad {...iconProps} />;
  if (iconName === 'IceCream' || lowerName.includes('dessert')) return <IceCream {...iconProps} />;
  if (iconName === 'CupSoda' || lowerName.includes('drink')) return <CupSoda {...iconProps} />;
  if (name === 'All') return <Layers {...iconProps} />;
  
  return <Utensils {...iconProps} />;
};

export const CategoryChips: React.FC<CategoryChipsProps> = ({
  categories,
  selectedCategory,
  onSelectCategory,
  totalFilteredCount,
}) => {
  return (
    <div className="w-full my-6">
      <div className="flex items-center justify-between mb-3 px-1">
        <div className="flex items-center gap-2">
          <span className="text-xs font-semibold uppercase tracking-wider text-stone-500">
            GraphQL Filter Categories
          </span>
          <span className="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium bg-amber-100 text-amber-800">
            {categories.length} loaded
          </span>
        </div>
        <span className="text-xs text-stone-500 font-medium">
          Active Filter: <strong className="text-amber-700">{selectedCategory}</strong>
        </span>
      </div>

      {/* Chips Container */}
      <div className="flex flex-wrap items-center gap-2.5 p-1.5 bg-stone-100/80 rounded-2xl border border-stone-200/80 shadow-inner">
        {categories.map((cat) => {
          const isSelected = selectedCategory === cat.name;

          return (
            <button
              key={cat.id || cat.slug}
              onClick={() => onSelectCategory(cat.name)}
              className={`
                group relative inline-flex items-center gap-2.5 px-4 py-2.5 rounded-xl text-sm font-semibold
                transition-all duration-200 ease-out cursor-pointer select-none focus:outline-none focus:ring-2 focus:ring-amber-500 focus:ring-offset-1
                ${
                  isSelected
                    ? 'bg-amber-600 text-white shadow-md shadow-amber-600/25 border border-amber-500 scale-[1.02]'
                    : 'bg-white text-stone-700 hover:bg-stone-50 hover:text-stone-900 border border-stone-200/90 shadow-2xs hover:border-amber-300'
                }
              `}
            >
              {getCategoryIcon(cat.icon, cat.name)}
              <span>{cat.name}</span>

              {/* Item count chip badge */}
              {typeof cat.count === 'number' && (
                <span
                  className={`
                    px-2 py-0.5 rounded-full text-xs font-medium transition-colors
                    ${
                      isSelected
                        ? 'bg-amber-700/80 text-amber-50'
                        : 'bg-stone-100 text-stone-500 group-hover:bg-stone-200'
                    }
                  `}
                >
                  {isSelected ? totalFilteredCount : cat.count}
                </span>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
};
