import React from "react";
import { Utensils, Heart, ShieldCheck, Zap } from "lucide-react";

export const Footer: React.FC = () => {
  return (
    <footer className="bg-stone-900 text-stone-400 py-12 border-t border-stone-800 mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          <div>
            <div className="flex items-center gap-2 mb-3">
              <div className="w-8 h-8 rounded-xl bg-emerald-600 text-white flex items-center justify-center font-bold">
                B
              </div>
              <span className="font-bold text-white text-lg">BiteAI Express</span>
            </div>
            <p className="text-xs text-stone-400 leading-relaxed mb-4">
              AI-Powered gourmet food delivery platform combining Next.js SSR architecture, GraphQL menu data, Firebase auth & real-time order history, and Redux Thunk cart state.
            </p>
          </div>

          <div>
            <h4 className="text-sm font-bold text-white mb-3">Architecture Stack</h4>
            <ul className="text-xs space-y-2">
              <li className="flex items-center gap-1.5"><Zap className="w-3.5 h-3.5 text-emerald-400" /> Next.js & React 19 SPA Routing</li>
              <li className="flex items-center gap-1.5"><Zap className="w-3.5 h-3.5 text-emerald-400" /> Apollo Client & GraphQL API</li>
              <li className="flex items-center gap-1.5"><Zap className="w-3.5 h-3.5 text-emerald-400" /> Redux Toolkit & Redux Thunk</li>
              <li className="flex items-center gap-1.5"><Zap className="w-3.5 h-3.5 text-emerald-400" /> Firebase Auth & Firestore Realtime</li>
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-bold text-white mb-3">AI Features</h4>
            <ul className="text-xs space-y-2">
              <li>Gemini-Powered Sommelier</li>
              <li>Smart Craving & Mood Matcher</li>
              <li>Dynamic AI Discount Engine</li>
              <li>Nutritional Calorie Breakdown</li>
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-bold text-white mb-3">Guaranteed Freshness</h4>
            <div className="bg-stone-800/80 p-3 rounded-xl border border-stone-700/60 text-xs">
              <div className="flex items-center gap-1.5 text-emerald-400 font-semibold mb-1">
                <ShieldCheck className="w-4 h-4" /> 30-Minute Delivery Promise
              </div>
              <p className="text-[11px] text-stone-400">
                Freshly prepared by artisan chefs and delivered steaming hot to your doorstep.
              </p>
            </div>
          </div>
        </div>

        <div className="border-t border-stone-800 pt-6 flex flex-col sm:flex-row justify-between items-center text-xs text-stone-500 gap-4">
          <p>© {new Date().getFullYear()} BiteAI Express. All rights reserved.</p>
          <p className="flex items-center gap-1">
            Built with <Heart className="w-3.5 h-3.5 text-rose-500 fill-rose-500" /> for Mohit
          </p>
        </div>
      </div>
    </footer>
  );
};
