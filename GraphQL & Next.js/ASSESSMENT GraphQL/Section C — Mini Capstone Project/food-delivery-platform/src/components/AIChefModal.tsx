import React, { useState } from "react";
import { Sparkles, Bot, ArrowRight, Check, Utensils, RefreshCw } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { MenuItem } from "../types";
import { useAppDispatch, useAppSelector } from "../store";
import { addToCart } from "../store/cartSlice";

interface AIChefModalProps {
  isOpen: boolean;
  onClose: () => void;
  allMenuItems: MenuItem[];
}

export const AIChefModal: React.FC<AIChefModalProps> = ({ isOpen, onClose, allMenuItems }) => {
  const [prompt, setPrompt] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<{
    headline: string;
    reasoning: string;
    pairingTips: string;
    matchedItems: MenuItem[];
  } | null>(null);

  const dispatch = useAppDispatch();
  const cartItems = useAppSelector((state) => state.cart.items);

  const handleAskAI = async (customPrompt?: string) => {
    const activePrompt = customPrompt || prompt;
    if (!activePrompt.trim()) return;

    setLoading(true);
    try {
      const res = await fetch("/api/ai/recommend", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          userPrompt: activePrompt,
          cartItems: cartItems.map((ci) => ({ id: ci.id, name: ci.menuItem.name })),
        }),
      });

      const json = await res.json();
      if (json.success && json.data) {
        const matched = allMenuItems.filter((m) => json.data.dishIds?.includes(m.id));
        setResult({
          headline: json.data.headline || "Chef Recommendations",
          reasoning: json.data.reasoning || "Picked based on your flavor profile.",
          pairingTips: json.data.pairingTips || "",
          matchedItems: matched.length > 0 ? matched : allMenuItems.slice(0, 2),
        });
      }
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  const addAllToCart = () => {
    if (result?.matchedItems) {
      result.matchedItems.forEach((item) => {
        dispatch(addToCart({ menuItem: item, quantity: 1 }));
      });
      onClose();
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-stone-900/60 backdrop-blur-xs">
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 10 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95 }}
        className="bg-white rounded-3xl max-w-xl w-full p-6 shadow-2xl border border-stone-200 relative overflow-hidden"
      >
        <div className="flex items-center justify-between pb-4 border-b border-stone-100 mb-4">
          <div className="flex items-center gap-2.5">
            <div className="w-10 h-10 rounded-2xl bg-emerald-100 text-emerald-800 flex items-center justify-center">
              <Sparkles className="w-5 h-5 text-emerald-700" />
            </div>
            <div>
              <h2 className="text-lg font-bold text-stone-900">AI Food Sommelier</h2>
              <p className="text-xs text-stone-500">Powered by Gemini AI Intelligence</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-stone-100 text-stone-500 hover:bg-stone-200 flex items-center justify-center font-bold"
          >
            ✕
          </button>
        </div>

        {/* Input box */}
        <div className="mb-4">
          <label className="text-xs font-semibold text-stone-700 block mb-1.5">
            What are you in the mood for today?
          </label>
          <div className="flex gap-2">
            <input
              type="text"
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              placeholder="e.g. High protein, spicy comfort meal after workout..."
              className="flex-1 bg-stone-50 border border-stone-200 rounded-xl px-4 py-2.5 text-sm text-stone-800 focus:outline-none focus:ring-2 focus:ring-emerald-600"
              onKeyDown={(e) => e.key === "Enter" && handleAskAI()}
            />
            <button
              onClick={() => handleAskAI()}
              disabled={loading || !prompt.trim()}
              className="bg-emerald-700 hover:bg-emerald-800 disabled:opacity-50 text-white font-bold px-4 py-2.5 rounded-xl text-sm flex items-center gap-1.5 transition-colors"
            >
              {loading ? (
                <RefreshCw className="w-4 h-4 animate-spin" />
              ) : (
                <>
                  <Sparkles className="w-4 h-4" /> Match
                </>
              )}
            </button>
          </div>
        </div>

        {/* Preset Prompt Pills */}
        <div className="flex flex-wrap gap-1.5 mb-5">
          {[
            "🌶️ Spicy Comfort Feast",
            "🥗 Healthy Low Carb Poke",
            "🧀 Cheesy Gourmet Pizza Pair",
            "⚡ Quick 10-Min Meal",
          ].map((preset) => (
            <button
              key={preset}
              onClick={() => {
                setPrompt(preset);
                handleAskAI(preset);
              }}
              className="bg-stone-100 hover:bg-emerald-50 hover:text-emerald-700 text-stone-600 text-xs font-medium px-3 py-1.5 rounded-full border border-stone-200/80 transition-colors"
            >
              {preset}
            </button>
          ))}
        </div>

        {/* Results Area */}
        {result && (
          <div className="bg-emerald-50/60 border border-emerald-200/80 rounded-2xl p-4 mb-4">
            <div className="flex items-center gap-2 mb-2">
              <Bot className="w-4 h-4 text-emerald-700" />
              <h3 className="font-bold text-emerald-950 text-sm">{result.headline}</h3>
            </div>
            <p className="text-stone-700 text-xs mb-3 leading-relaxed">{result.reasoning}</p>

            {result.pairingTips && (
              <p className="text-emerald-800 text-[11px] italic bg-white/80 p-2 rounded-lg mb-3">
                💡 <strong>Sommelier Tip:</strong> {result.pairingTips}
              </p>
            )}

            <div className="space-y-2 mb-4">
              {result.matchedItems.map((item) => (
                <div key={item.id} className="bg-white p-2.5 rounded-xl flex items-center justify-between border border-stone-200/60 shadow-2xs">
                  <div className="flex items-center gap-3">
                    <img src={item.image} alt={item.name} className="w-10 h-10 rounded-lg object-cover" />
                    <div>
                      <h4 className="font-semibold text-stone-900 text-xs">{item.name}</h4>
                      <span className="text-emerald-700 font-bold text-xs">${item.price.toFixed(2)}</span>
                    </div>
                  </div>
                  <button
                    onClick={() => dispatch(addToCart({ menuItem: item, quantity: 1 }))}
                    className="bg-stone-900 hover:bg-emerald-700 text-white text-xs px-3 py-1 rounded-lg font-medium transition-colors"
                  >
                    + Add
                  </button>
                </div>
              ))}
            </div>

            <button
              onClick={addAllToCart}
              className="w-full bg-emerald-700 hover:bg-emerald-800 text-white font-bold py-2.5 rounded-xl text-xs flex items-center justify-center gap-2"
            >
              <Check className="w-4 h-4" /> Add All Recommended Items to Cart
            </button>
          </div>
        )}
      </motion.div>
    </div>
  );
};
