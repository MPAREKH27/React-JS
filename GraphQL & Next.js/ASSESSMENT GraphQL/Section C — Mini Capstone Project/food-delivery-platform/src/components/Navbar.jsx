import React, { useState } from "react";
import { ShoppingBag, User, LogOut, Utensils, Sparkles, History, Home, Menu as MenuIcon, X } from "lucide-react";
import { useAuth } from "../context/AuthContext";
import { useAppSelector } from "../store";

interface NavbarProps {
  currentPath: string;
  onNavigate: (path: string) => void;
  onOpenAIChef?: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ currentPath, onNavigate, onOpenAIChef }) => {
  const { user, logout } = useAuth();
  const cartItems = useAppSelector((state) => state.cart.items);
  const totalCartCount = cartItems.reduce((acc, item) => acc + item.quantity, 0);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = [
    { name: "Home", path: "/", icon: Home },
    { name: "Restaurant Menu", path: "/menu", icon: Utensils },
    { name: "Order History", path: "/history", icon: History },
  ];

  return (
    <nav className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-stone-200/80 shadow-2xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Brand Logo */}
          <div
            onClick={() => onNavigate("/")}
            className="flex items-center gap-2.5 cursor-pointer group select-none"
          >
            <div className="w-10 h-10 rounded-2xl bg-emerald-700 text-white flex items-center justify-center font-black text-xl shadow-xs group-hover:bg-emerald-800 transition-colors">
              B
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <span className="font-black text-stone-900 text-lg tracking-tight">BiteAI</span>
                <span className="bg-emerald-100 text-emerald-800 text-[10px] font-bold px-1.5 py-0.5 rounded-md uppercase">Express</span>
              </div>
              <p className="text-[10px] text-stone-400 font-medium">AI-Powered Gourmet Delivery</p>
            </div>
          </div>

          {/* Desktop Navigation Links */}
          <div className="hidden md:flex items-center space-x-1">
            {navLinks.map((link) => {
              const Icon = link.icon;
              const isActive = currentPath === link.path;
              return (
                <button
                  key={link.path}
                  id={`nav-link-${link.name.toLowerCase().replace(/\s+/g, "-")}`}
                  onClick={() => onNavigate(link.path)}
                  className={`px-4 py-2 rounded-xl text-sm font-semibold flex items-center gap-2 transition-all ${
                    isActive
                      ? "bg-stone-900 text-white shadow-xs"
                      : "text-stone-600 hover:text-stone-900 hover:bg-stone-100"
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  {link.name}
                </button>
              );
            })}
          </div>

          {/* Action Area: AI Assistant Button, Cart, Auth */}
          <div className="flex items-center space-x-2 sm:space-x-3">
            {/* AI Sommelier trigger */}
            {onOpenAIChef && (
              <button
                id="ai-sommelier-btn"
                onClick={onOpenAIChef}
                className="hidden sm:flex items-center gap-1.5 bg-emerald-50 text-emerald-800 hover:bg-emerald-100 border border-emerald-200 px-3 py-1.5 rounded-xl text-xs font-bold transition-all"
              >
                <Sparkles className="w-3.5 h-3.5 text-emerald-600" />
                <span>AI Sommelier</span>
              </button>
            )}

            {/* Cart Trigger */}
            <button
              id="nav-cart-btn"
              onClick={() => onNavigate("/checkout")}
              className="relative p-2.5 rounded-xl bg-stone-100 hover:bg-stone-200 text-stone-800 transition-colors flex items-center justify-center"
              aria-label="Shopping Cart"
            >
              <ShoppingBag className="w-5 h-5" />
              {totalCartCount > 0 && (
                <span className="absolute -top-1.5 -right-1.5 bg-emerald-600 text-white font-black text-[11px] w-5 h-5 rounded-full flex items-center justify-center shadow-xs animate-bounce">
                  {totalCartCount}
                </span>
              )}
            </button>

            {/* Auth Session Button */}
            {user ? (
              <div className="flex items-center space-x-2 pl-2 border-l border-stone-200">
                <div className="hidden lg:block text-right">
                  <span className="block text-xs font-bold text-stone-900 truncate max-w-[120px]">
                    {user.displayName || user.email.split("@")[0]}
                  </span>
                  <span className="block text-[10px] text-stone-400">Signed In</span>
                </div>
                <button
                  id="nav-logout-btn"
                  onClick={() => logout()}
                  className="p-2 rounded-xl text-stone-400 hover:text-red-600 hover:bg-red-50 transition-colors"
                  title="Sign Out"
                >
                  <LogOut className="w-4 h-4" />
                </button>
              </div>
            ) : (
              <button
                id="nav-login-btn"
                onClick={() => onNavigate("/auth")}
                className="bg-emerald-700 hover:bg-emerald-800 text-white font-bold text-xs px-3.5 py-2 rounded-xl transition-all shadow-xs flex items-center gap-1.5"
              >
                <User className="w-3.5 h-3.5" />
                <span>Sign In</span>
              </button>
            )}

            {/* Mobile Menu Toggle */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 rounded-xl text-stone-600 hover:bg-stone-100"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <MenuIcon className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-white border-b border-stone-200 px-4 pt-2 pb-4 space-y-2">
          {navLinks.map((link) => {
            const Icon = link.icon;
            const isActive = currentPath === link.path;
            return (
              <button
                key={link.path}
                onClick={() => {
                  onNavigate(link.path);
                  setMobileMenuOpen(false);
                }}
                className={`w-full px-4 py-2.5 rounded-xl text-sm font-semibold flex items-center gap-3 ${
                  isActive ? "bg-stone-900 text-white" : "text-stone-700 hover:bg-stone-100"
                }`}
              >
                <Icon className="w-4 h-4" />
                {link.name}
              </button>
            );
          })}
          {onOpenAIChef && (
            <button
              onClick={() => {
                onOpenAIChef();
                setMobileMenuOpen(false);
              }}
              className="w-full bg-emerald-50 text-emerald-800 font-bold p-2.5 rounded-xl text-sm flex items-center gap-2"
            >
              <Sparkles className="w-4 h-4 text-emerald-600" /> Ask AI Chef Sommelier
            </button>
          )}
        </div>
      )}
    </nav>
  );
};
