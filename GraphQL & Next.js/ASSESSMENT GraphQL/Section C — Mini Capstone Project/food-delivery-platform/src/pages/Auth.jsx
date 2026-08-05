import React, { useState } from "react";
import { useAuth } from "../context/AuthContext";
import { Lock, Mail, UserPlus, LogIn, Sparkles, CheckCircle2, ShieldCheck, RefreshCw } from "lucide-react";
import { motion } from "motion/react";

interface AuthProps {
  onNavigate: (path: string) => void;
}

export const Auth: React.FC<AuthProps> = ({ onNavigate }) => {
  const { user, login, signup } = useAuth();
  const [isLoginTab, setIsLoginTab] = useState(true);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !password) {
      setError("Please fill in both email and password.");
      return;
    }

    setLoading(true);
    setError(null);

    try {
      if (isLoginTab) {
        await login(email, password);
      } else {
        await signup(email, password);
      }
      onNavigate("/history");
    } catch (err: any) {
      setError(err.message || "Authentication failed. Please check credentials.");
    } finally {
      setLoading(false);
    }
  };

  const handleDemoLogin = async () => {
    setLoading(true);
    setError(null);
    try {
      await login("gourmet.diner@biteai.com", "pass123456");
      onNavigate("/history");
    } catch (err: any) {
      setError("Demo login failed.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div id="auth-page-container" className="max-w-md mx-auto my-8 space-y-6">
      <div className="bg-white rounded-3xl border border-stone-200/90 p-8 shadow-xl relative overflow-hidden">
        {/* Header Icon */}
        <div className="text-center space-y-2 mb-8">
          <div className="w-12 h-12 rounded-2xl bg-emerald-100 text-emerald-800 flex items-center justify-center mx-auto shadow-xs">
            <ShieldCheck className="w-6 h-6 text-emerald-700" />
          </div>
          <h1 className="text-2xl font-black text-stone-900">
            {isLoginTab ? "Welcome Back to BiteAI" : "Create Diner Account"}
          </h1>
          <p className="text-xs text-stone-500">
            Firebase Authentication session persistence with onAuthStateChanged
          </p>
        </div>

        {/* Auth Toggle Tabs */}
        <div className="flex bg-stone-100 p-1 rounded-2xl mb-6">
          <button
            onClick={() => {
              setIsLoginTab(true);
              setError(null);
            }}
            className={`flex-1 py-2 text-xs font-bold rounded-xl transition-all ${
              isLoginTab ? "bg-white text-stone-900 shadow-xs" : "text-stone-500 hover:text-stone-800"
            }`}
          >
            Sign In
          </button>
          <button
            onClick={() => {
              setIsLoginTab(false);
              setError(null);
            }}
            className={`flex-1 py-2 text-xs font-bold rounded-xl transition-all ${
              !isLoginTab ? "bg-white text-stone-900 shadow-xs" : "text-stone-500 hover:text-stone-800"
            }`}
          >
            Create Account
          </button>
        </div>

        {/* User Logged In Warning */}
        {user && (
          <div className="bg-emerald-50 border border-emerald-200 rounded-2xl p-4 mb-6 text-xs text-emerald-900 flex items-center justify-between">
            <div>
              <p className="font-bold">Currently signed in as:</p>
              <p className="text-[11px] text-emerald-700">{user.email}</p>
            </div>
            <button
              onClick={() => onNavigate("/history")}
              className="bg-emerald-700 text-white font-bold text-[11px] px-3 py-1.5 rounded-lg"
            >
              Go to History
            </button>
          </div>
        )}

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-semibold text-stone-700 mb-1">Email Address</label>
            <div className="relative">
              <Mail className="w-4 h-4 text-stone-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                id="auth-email-input"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="diner@example.com"
                className="w-full pl-10 pr-4 py-2.5 bg-stone-50 border border-stone-200 rounded-2xl text-xs sm:text-sm text-stone-800 focus:outline-none focus:ring-2 focus:ring-emerald-600"
                required
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-stone-700 mb-1">Password</label>
            <div className="relative">
              <Lock className="w-4 h-4 text-stone-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                id="auth-password-input"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full pl-10 pr-4 py-2.5 bg-stone-50 border border-stone-200 rounded-2xl text-xs sm:text-sm text-stone-800 focus:outline-none focus:ring-2 focus:ring-emerald-600"
                required
              />
            </div>
          </div>

          {error && (
            <p className="text-xs text-rose-600 bg-rose-50 p-3 rounded-xl border border-rose-200 font-medium">
              {error}
            </p>
          )}

          <button
            id="auth-submit-btn"
            type="submit"
            disabled={loading}
            className="w-full bg-emerald-700 hover:bg-emerald-800 disabled:opacity-50 text-white font-bold py-3.5 rounded-2xl text-xs sm:text-sm shadow-md transition-all flex items-center justify-center gap-2"
          >
            {loading ? (
              <RefreshCw className="w-4 h-4 animate-spin" />
            ) : isLoginTab ? (
              <>
                <LogIn className="w-4 h-4" /> Sign In to Session
              </>
            ) : (
              <>
                <UserPlus className="w-4 h-4" /> Create Firebase Account
              </>
            )}
          </button>
        </form>

        {/* Demo Fast Login */}
        <div className="pt-6 mt-6 border-t border-stone-100 text-center space-y-3">
          <p className="text-[11px] text-stone-400 font-medium">Want to test real-time order history instantly?</p>
          <button
            id="demo-login-btn"
            onClick={handleDemoLogin}
            disabled={loading}
            className="w-full bg-stone-100 hover:bg-stone-200 text-stone-800 font-bold py-2.5 rounded-2xl text-xs transition-colors flex items-center justify-center gap-2"
          >
            <Sparkles className="w-3.5 h-3.5 text-emerald-600" />
            <span>1-Click Demo Diner Account</span>
          </button>
        </div>
      </div>
    </div>
  );
};
