import React from 'react';
import { FoodItemCard } from './FoodItemCard';
import { FoodItem } from '../types';
import { Utensils } from 'lucide-react';

// Hardcoded array of food item objects (at least 5 items)
const sampleFoodItems: FoodItem[] = [
  {
    id: 'food-1',
    name: 'Truffle Mushroom Burger',
    price: 14.99,
    category: 'Burgers',
    isAvailable: true,
  },
  {
    id: 'food-2',
    name: 'Artisan Margherita Pizza',
    price: 16.50,
    category: 'Pizza',
    isAvailable: true,
  },
  {
    id: 'food-3',
    name: 'Dragon Roll Sushi',
    price: 18.25,
    category: 'Japanese',
    isAvailable: true,
  },
  {
    id: 'food-4',
    name: 'Smoked Beef Brisket Bowl',
    price: 15.75,
    category: 'BBQ',
    isAvailable: false, // Demonstrates disabled/greyed out state
  },
  {
    id: 'food-5',
    name: 'Organic Matcha Latte & Cookie',
    price: 7.99,
    category: 'Beverages & Desserts',
    isAvailable: true,
  },
  {
    id: 'food-6',
    name: 'Crispy Falafel Wrap',
    price: 11.49,
    category: 'Mediterranean',
    isAvailable: true,
  },
];

export const Task1FoodCards: React.FC = () => {
  return (
    <section id="task-1-section" className="space-y-6">
      <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-sm">
        <div className="flex items-center gap-3 mb-2">
          <div className="p-2 bg-indigo-50 text-indigo-600 rounded-lg">
            <Utensils className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-xl font-bold text-slate-900">
              Task 1: Food Item Card Component
            </h2>
            <p className="text-sm text-slate-500">
              Demonstrates reusable component with state (`isInCart`), props (`name`, `price`, `category`, `isAvailable`), and disabled states.
            </p>
          </div>
        </div>

        <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {sampleFoodItems.map((item) => (
            <FoodItemCard
              key={item.id}
              name={item.name}
              price={item.price}
              category={item.category}
              isAvailable={item.isAvailable}
            />
          ))}
        </div>
      </div>
    </section>
  );
};
