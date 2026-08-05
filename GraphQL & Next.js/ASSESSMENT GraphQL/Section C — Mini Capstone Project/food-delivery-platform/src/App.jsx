import React, { useState, useEffect } from "react";
import { ApolloProvider } from "@apollo/client/react";
import { Provider as ReduxProvider } from "react-redux";
import { apolloClient } from "./lib/apolloClient";
import { store } from "./store";
import { AuthProvider } from "./context/AuthContext";

import { Navbar } from "./components/Navbar";
import { Footer } from "./components/Footer";
import { AIChefModal } from "./components/AIChefModal";

import { Home } from "./pages/Home";
import { Menu } from "./pages/Menu";
import { OrderHistory } from "./pages/OrderHistory";
import { Checkout } from "./pages/Checkout";
import { Auth } from "./pages/Auth";
import { MenuItem } from "./types";

function MainApp() {
  const [currentPath, setCurrentPath] = useState<string>(() => {
    return window.location.pathname || "/";
  });
  const [isAIChefOpen, setIsAIChefOpen] = useState(false);
  const [allMenuItems, setAllMenuItems] = useState<MenuItem[]>([]);

  // Navigation router handler
  const navigate = (path: string) => {
    setCurrentPath(path);
    window.history.pushState({}, "", path);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  // Handle browser back/forward buttons
  useEffect(() => {
    const handlePopState = () => {
      setCurrentPath(window.location.pathname || "/");
    };
    window.addEventListener("popstate", handlePopState);
    return () => window.removeEventListener("popstate", handlePopState);
  }, []);

  return (
    <div className="min-h-screen bg-stone-100/70 text-stone-900 font-sans flex flex-col justify-between selection:bg-emerald-200 selection:text-emerald-900">
      <div>
        {/* Shared Navbar Component on Every Page */}
        <Navbar
          currentPath={currentPath}
          onNavigate={navigate}
          onOpenAIChef={() => setIsAIChefOpen(true)}
        />

        {/* Next.js File-Based Routing Page Switcher */}
        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
          {currentPath === "/" && (
            <Home
              onNavigate={navigate}
              onOpenAIChef={() => setIsAIChefOpen(true)}
            />
          )}

          {currentPath === "/menu" && (
            <Menu
              onOpenAIChef={() => setIsAIChefOpen(true)}
              onSetAllMenuItems={(items) => setAllMenuItems(items)}
            />
          )}

          {currentPath === "/history" && (
            <OrderHistory onNavigate={navigate} />
          )}

          {currentPath === "/checkout" && (
            <Checkout onNavigate={navigate} />
          )}

          {currentPath === "/auth" && (
            <Auth onNavigate={navigate} />
          )}

          {/* Catch-all fallback */}
          {!["/", "/menu", "/history", "/checkout", "/auth"].includes(currentPath) && (
            <Home
              onNavigate={navigate}
              onOpenAIChef={() => setIsAIChefOpen(true)}
            />
          )}
        </main>
      </div>

      {/* Shared Footer Component */}
      <Footer />

      {/* AI Sommelier Gemini Modal */}
      <AIChefModal
        isOpen={isAIChefOpen}
        onClose={() => setIsAIChefOpen(false)}
        allMenuItems={allMenuItems}
      />
    </div>
  );
}

export default function App() {
  return (
    <ApolloProvider client={apolloClient}>
      <ReduxProvider store={store}>
        <AuthProvider>
          <MainApp />
        </AuthProvider>
      </ReduxProvider>
    </ApolloProvider>
  );
}
