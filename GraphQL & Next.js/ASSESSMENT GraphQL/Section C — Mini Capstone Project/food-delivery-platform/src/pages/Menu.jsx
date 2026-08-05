import React, { useState } from "react";
import { useQuery } from "@apollo/client/react";
import { gql } from "@apollo/client";
import { MenuItem, Category } from "../types";
import { FoodItemCard } from "../components/FoodItemCard";
import { Search, Sparkles, Filter, Leaf, Flame, Utensils, RefreshCw } from "lucide-react";

const GET_MENU_DATA = gql`
  query GetMenuData($category: String, $search: String) {
    categories {
      id
      name
      icon
    }
    menuItems(category: $category, search: $search) {
      id
      name
      description
      price
      category
      image
      rating
      calories
      prepTime
      isVegetarian
      isSpicy
      isPopular
      tags
    }
  }
`;

interface MenuProps {
  onOpenAIChef: () => void;
  onSetAllMenuItems?: (items: MenuItem[]) => void;
}

export const Menu: React.FC<MenuProps> = ({ onOpenAIChef, onSetAllMenuItems }) => {
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [searchTerm, setSearchTerm] = useState("");
  const [vegOnly, setVegOnly] = useState(false);
  const [spicyOnly, setSpicyOnly] = useState(false);

  // Fetch menu data using Apollo Client's useQuery hook against GraphQL API
  const { data, loading, error, refetch } = useQuery<{
    categories: Category[];
    menuItems: MenuItem[];
  }>(GET_MENU_DATA, {
    variables: {
      category: selectedCategory,
      search: searchTerm,
    },
  });

  React.useEffect(() => {
    if (data?.menuItems && onSetAllMenuItems) {
      onSetAllMenuItems(data.menuItems);
    }
  }, [data, onSetAllMenuItems]);

  // Client side dietary filtering
  const filteredItems = (data?.menuItems || []).filter((item) => {
    if (vegOnly && !item.isVegetarian) return false;
    if (spicyOnly && !item.isSpicy) return false;
    return true;
  });

  return (
    <div id="menu-page-container" className="space-y-8">
      {/* Header Banner */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-white p-6 sm:p-8 rounded-3xl border border-stone-200/90 shadow-2xs">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="bg-emerald-100 text-emerald-800 text-[11px] font-bold px-2.5 py-0.5 rounded-full uppercase">
              GraphQL API Streaming
            </span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-black text-stone-900 tracking-tight">
            Gourmet Restaurant Menu
          </h1>
          <p className="text-stone-500 text-xs sm:text-sm mt-1">
            Explore fresh dishes fetched via Apollo GraphQL Client. Use AI Sommelier for instant flavor pairings.
          </p>
        </div>

        <button
          id="menu-ai-sommelier-trigger"
          onClick={onOpenAIChef}
          className="bg-emerald-700 hover:bg-emerald-800 text-white font-bold px-5 py-3 rounded-2xl text-xs sm:text-sm flex items-center gap-2 transition-all shadow-xs shrink-0"
        >
          <Sparkles className="w-4 h-4 text-emerald-300" />
          <span>Ask AI Sommelier</span>
        </button>
      </div>

      {/* Filter and Search Bar */}
      <div className="bg-white p-4 sm:p-6 rounded-3xl border border-stone-200/90 space-y-4 shadow-2xs">
        <div className="flex flex-col sm:flex-row gap-3">
          {/* Search Input */}
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-stone-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              id="menu-search-input"
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search dishes by name, ingredient, or tag..."
              className="w-full pl-10 pr-4 py-2.5 bg-stone-50 border border-stone-200 rounded-2xl text-xs sm:text-sm text-stone-800 focus:outline-none focus:ring-2 focus:ring-emerald-600 transition-all"
            />
            {searchTerm && (
              <button
                onClick={() => setSearchTerm("")}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-stone-400 hover:text-stone-700 text-xs font-bold"
              >
                ✕
              </button>
            )}
          </div>

          {/* Dietary Checkbox Toggles */}
          <div className="flex items-center gap-2">
            <button
              id="filter-veg-toggle"
              onClick={() => setVegOnly(!vegOnly)}
              className={`px-3.5 py-2.5 rounded-2xl text-xs font-bold flex items-center gap-1.5 transition-all ${
                vegOnly
                  ? "bg-emerald-700 text-white"
                  : "bg-stone-100 text-stone-600 hover:bg-stone-200"
              }`}
            >
              <Leaf className="w-3.5 h-3.5" /> Vegetarian
            </button>

            <button
              id="filter-spicy-toggle"
              onClick={() => setSpicyOnly(!spicyOnly)}
              className={`px-3.5 py-2.5 rounded-2xl text-xs font-bold flex items-center gap-1.5 transition-all ${
                spicyOnly
                  ? "bg-rose-700 text-white"
                  : "bg-stone-100 text-stone-600 hover:bg-stone-200"
              }`}
            >
              <Flame className="w-3.5 h-3.5" /> Spicy
            </button>
          </div>
        </div>

        {/* Category Tabs */}
        <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none">
          {data?.categories ? (
            data.categories.map((cat) => {
              const isActive = selectedCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  id={`cat-tab-${cat.id}`}
                  onClick={() => setSelectedCategory(cat.id)}
                  className={`px-4 py-2 rounded-2xl text-xs font-bold whitespace-nowrap transition-all ${
                    isActive
                      ? "bg-stone-900 text-white shadow-xs"
                      : "bg-stone-100 text-stone-600 hover:bg-stone-200"
                  }`}
                >
                  {cat.name}
                </button>
              );
            })
          ) : (
            <div className="flex gap-2">
              {["All", "Burgers", "Pizza", "Bowls", "Asian", "Desserts", "Drinks"].map((name) => (
                <div key={name} className="h-8 bg-stone-200 rounded-2xl w-20 animate-pulse" />
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Apollo Client Query Loading State */}
      {loading && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {[1, 2, 3, 4, 5, 6].map((i) => (
            <FoodItemCard key={i} loading={true} />
          ))}
        </div>
      )}

      {/* Apollo Client Query Error State */}
      {error && (
        <FoodItemCard error={error.message || "Failed to fetch GraphQL menu items"} />
      )}

      {/* Render Menu Items */}
      {!loading && !error && (
        <>
          {filteredItems.length === 0 ? (
            <div className="bg-white rounded-3xl border border-stone-200 p-12 text-center text-stone-500">
              <Utensils className="w-12 h-12 text-stone-300 mx-auto mb-3" />
              <h3 className="font-bold text-stone-800 text-base mb-1">No items match your criteria</h3>
              <p className="text-xs mb-4">Try clearing filters or search for something else.</p>
              <button
                onClick={() => {
                  setSelectedCategory("all");
                  setSearchTerm("");
                  setVegOnly(false);
                  setSpicyOnly(false);
                }}
                className="bg-emerald-700 text-white text-xs font-bold px-4 py-2 rounded-xl"
              >
                Reset All Filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredItems.map((item) => (
                <FoodItemCard key={item.id} item={item} />
              ))}
            </div>
          )}
        </>
      )}
    </div>
  );
};
