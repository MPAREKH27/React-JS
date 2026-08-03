import React from 'react';
import { Restaurant } from '../types';
import { Star, Clock, MapPin, Tag } from 'lucide-react';

interface RestaurantCardProps {
  restaurant: Restaurant;
}

export const RestaurantCard: React.FC<RestaurantCardProps> = ({ restaurant }) => {
  return (
    <div
      id={`restaurant-card-${restaurant.id}`}
      className="bg-white rounded-xl overflow-hidden border border-slate-200 shadow-xs hover:shadow-md transition-all duration-200 flex flex-col group"
    >
      {/* Image Container */}
      <div className="relative h-44 overflow-hidden bg-slate-100">
        <img
          src={restaurant.image || 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=600&q=80'}
          alt={restaurant.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          loading="lazy"
        />
        {restaurant.rating && (
          <div className="absolute top-3 right-3 bg-emerald-600 text-white text-xs font-bold px-2.5 py-1 rounded-full flex items-center gap-1 shadow-sm">
            <Star className="w-3.5 h-3.5 fill-current" />
            <span>{restaurant.rating.toFixed(1)}</span>
          </div>
        )}
      </div>

      {/* Content Container */}
      <div className="p-4 flex-1 flex flex-col justify-between">
        <div>
          <h3 className="text-lg font-bold text-slate-900 group-hover:text-amber-600 transition-colors line-clamp-1">
            {restaurant.name}
          </h3>
          <p className="text-xs font-medium text-amber-700 bg-amber-50 inline-block px-2 py-0.5 rounded-md mt-1 border border-amber-200/60">
            {restaurant.cuisine}
          </p>
        </div>

        <div className="mt-4 pt-3 border-t border-slate-100 space-y-2 text-xs text-slate-600">
          {restaurant.address && (
            <div className="flex items-center gap-1.5 text-slate-500">
              <MapPin className="w-3.5 h-3.5 shrink-0 text-slate-400" />
              <span className="truncate">{restaurant.address}</span>
            </div>
          )}

          <div className="flex items-center justify-between text-slate-700 font-medium">
            {restaurant.deliveryTime && (
              <div className="flex items-center gap-1">
                <Clock className="w-3.5 h-3.5 text-slate-400" />
                <span>{restaurant.deliveryTime}</span>
              </div>
            )}
            {restaurant.priceForTwo && (
              <div className="flex items-center gap-1 text-slate-600">
                <Tag className="w-3.5 h-3.5 text-slate-400" />
                <span>₹{restaurant.priceForTwo} for two</span>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
