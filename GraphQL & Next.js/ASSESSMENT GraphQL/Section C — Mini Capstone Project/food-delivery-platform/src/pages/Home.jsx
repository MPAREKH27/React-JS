import React from "react";
import { useQuery } from "@apollo/client/react";
import { gql } from "@apollo/client";
import { MenuItem } from "../types";
import { FoodItemCard } from "../components/FoodItemCard";
import { Sparkles, Utensils, ShieldCheck, Clock, Flame, ArrowRight, ChefHat, Star } from "lucide-react";
import { motion } from "motion/react";

const GET_FEATURED_ITEMS = gql`
  query GetFeaturedItems {
    featuredItems {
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

interface HomeProps {
  onNavigate: (path: string) => void;
  onOpenAIChef: () => void;
}

export const Home: React.FC<HomeProps> = ({ onNavigate, onOpenAIChef }) => {
  const { data, loading, error } = useQuery<{ featuredItems: MenuItem[] }>(GET_FEATURED_ITEMS);

  return (
    <div id="home-page-container" className="space-y-16">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-stone-900 rounded-3xl text-white p-8 sm:p-12 lg:p-16 border border-stone-800 shadow-xl">
        <div className="absolute inset-0 z-0 opacity-20 bg-[radial-[#10b981]_1px,transparent_1px] [background-size:16px_16px]" />
        
        <div className="relative z-10 max-w-2xl">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 bg-emerald-500/20 border border-emerald-500/30 text-emerald-300 text-xs font-bold px-3.5 py-1.5 rounded-full mb-6 backdrop-blur-md"
          >
            <Sparkles className="w-4 h-4 text-emerald-400" />
            <span>AI-Powered Sommelier & Delivery</span>
          </motion.div>

          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black tracking-tight leading-none mb-6">
            Gourmet Meals Match <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 via-teal-300 to-amber-300">
              Your Mood & Craving.
            </span>
          </h1>

          <p className="text-stone-300 text-sm sm:text-base leading-relaxed mb-8">
            Experience food delivery powered by Apollo GraphQL, Redux state engine, Firebase real-time sync, and Gemini AI. Tell our AI chef what you crave, or explore our chef-crafted menu.
          </p>

          <div className="flex flex-wrap items-center gap-3">
            <button
              id="hero-explore-menu-btn"
              onClick={() => onNavigate("/menu")}
              className="bg-emerald-600 hover:bg-emerald-700 text-white font-bold px-6 py-3.5 rounded-2xl text-sm flex items-center gap-2 transition-all shadow-lg active:scale-95"
            >
              <Utensils className="w-4 h-4" />
              <span>Explore Restaurant Menu</span>
            </button>

            <button
              id="hero-ai-sommelier-btn"
              onClick={onOpenAIChef}
              className="bg-white/10 hover:bg-white/20 text-white border border-white/20 font-bold px-6 py-3.5 rounded-2xl text-sm flex items-center gap-2 transition-all backdrop-blur-md"
            >
              <Sparkles className="w-4 h-4 text-emerald-400" />
              <span>Ask AI Sommelier</span>
            </button>
          </div>
        </div>

        {/* Feature Badges */}
        <div className="relative z-10 grid grid-cols-2 sm:grid-cols-4 gap-4 mt-12 pt-8 border-t border-stone-800 text-xs">
          <div className="flex items-center gap-2.5">
            <Clock className="w-5 h-5 text-emerald-400" />
            <div>
              <span className="font-bold text-white block">20-30 Min</span>
              <span className="text-stone-400">Fast Express Delivery</span>
            </div>
          </div>
          <div className="flex items-center gap-2.5">
            <ChefHat className="w-5 h-5 text-amber-400" />
            <div>
              <span className="font-bold text-white block">Artisan Chefs</span>
              <span className="text-stone-400">Fresh Ingredients</span>
            </div>
          </div>
          <div className="flex items-center gap-2.5">
            <Star className="w-5 h-5 text-amber-400" />
            <div>
              <span className="font-bold text-white block">4.9/5 Rating</span>
              <span className="text-stone-400">10k+ Happy Diners</span>
            </div>
          </div>
          <div className="flex items-center gap-2.5">
            <ShieldCheck className="w-5 h-5 text-emerald-400" />
            <div>
              <span className="font-bold text-white block">Live Tracking</span>
              <span className="text-stone-400">Real-time Firebase Sync</span>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Items GraphQL Section */}
      <section className="space-y-6">
        <div className="flex justify-between items-end">
          <div>
            <span className="text-emerald-700 font-bold text-xs uppercase tracking-wider block mb-1">GraphQL Menu Stream</span>
            <h2 className="text-2xl sm:text-3xl font-black text-stone-900">Featured Popular Dishes</h2>
          </div>
          <button
            onClick={() => onNavigate("/menu")}
            className="text-emerald-700 hover:text-emerald-800 font-bold text-xs flex items-center gap-1"
          >
            View All Dishes <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        {/* Loading Skeletons for Apollo GraphQL query */}
        {loading && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[1, 2, 3].map((n) => (
              <FoodItemCard key={n} loading={true} />
            ))}
          </div>
        )}

        {/* Error Handling */}
        {error && (
          <div className="bg-red-50 p-6 rounded-2xl text-red-700 text-center border border-red-200">
            <p className="font-bold mb-1">Error fetching menu from GraphQL API</p>
            <p className="text-xs">{error.message}</p>
          </div>
        )}

        {/* Render Menu Cards */}
        {data?.featuredItems && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {data.featuredItems.slice(0, 3).map((item) => (
              <FoodItemCard key={item.id} item={item} />
            ))}
          </div>
        )}
      </section>

      {/* AI Craving Banner */}
      <section className="bg-gradient-to-r from-emerald-800 to-teal-900 rounded-3xl p-8 sm:p-10 text-white flex flex-col md:flex-row items-center justify-between gap-6 shadow-md">
        <div className="space-y-2 max-w-xl">
          <div className="inline-flex items-center gap-1.5 bg-white/10 px-3 py-1 rounded-full text-xs font-semibold text-emerald-200">
            <Sparkles className="w-3.5 h-3.5" /> Gemini AI Sommelier Inside
          </div>
          <h3 className="text-2xl font-bold tracking-tight">Can't decide what to order?</h3>
          <p className="text-stone-200 text-xs sm:text-sm leading-relaxed">
            Describe your flavor preferences, dietary restrictions, or post-workout goals. Our AI Sommelier will generate custom dish pairings and apply secret promo codes!
          </p>
        </div>
        <button
          onClick={onOpenAIChef}
          className="bg-white hover:bg-stone-100 text-emerald-900 font-bold px-6 py-3.5 rounded-2xl text-sm whitespace-nowrap shadow-md transition-all active:scale-95"
        >
          Try AI Meal Sommelier
        </button>
      </section>
    </div>
  );
};
