import React, { useEffect, useState } from "react";
import { useAuth } from "../context/AuthContext";
import { subscribeToOrders } from "../lib/firebase";
import { Order } from "../types";
import { History, Package, Clock, MapPin, CheckCircle, Truck, AlertCircle, ShoppingBag, ArrowRight } from "lucide-react";
import { motion } from "motion/react";

interface OrderHistoryProps {
  onNavigate: (path: string) => void;
}

export const OrderHistory: React.FC<OrderHistoryProps> = ({ onNavigate }) => {
  const { user, loading: authLoading } = useAuth();
  const [orders, setOrders] = useState<Order[]>([]);
  const [loadingOrders, setLoadingOrders] = useState(true);

  // 1. Session Persistence & Authentication Guard: Redirect unauthenticated users
  useEffect(() => {
    if (!authLoading && !user) {
      onNavigate("/auth");
    }
  }, [user, authLoading, onNavigate]);

  // 2. Real-time Firestore onSnapshot() Order Stream
  useEffect(() => {
    if (!user) return;

    setLoadingOrders(true);
    const unsubscribe = subscribeToOrders(user.uid, (realtimeOrders) => {
      setOrders(realtimeOrders);
      setLoadingOrders(false);
    });

    return () => unsubscribe();
  }, [user]);

  if (authLoading || (!user && !authLoading)) {
    return (
      <div className="bg-white rounded-3xl p-12 text-center border border-stone-200 max-w-md mx-auto my-12 space-y-4">
        <div className="w-12 h-12 rounded-full bg-amber-100 text-amber-700 flex items-center justify-center mx-auto">
          <AlertCircle className="w-6 h-6" />
        </div>
        <h2 className="text-xl font-bold text-stone-900">Authentication Required</h2>
        <p className="text-xs text-stone-500">
          Redirecting to Sign In... Please login to access your real-time Firestore order history.
        </p>
      </div>
    );
  }

  return (
    <div id="order-history-page" className="space-y-8 max-w-4xl mx-auto">
      {/* Header */}
      <div className="bg-white p-6 sm:p-8 rounded-3xl border border-stone-200/90 flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-2xs">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="bg-emerald-100 text-emerald-800 text-[11px] font-bold px-2.5 py-0.5 rounded-full uppercase flex items-center gap-1">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping" />
              Firestore Real-Time onSnapshot()
            </span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-black text-stone-900 tracking-tight">Your Order History</h1>
          <p className="text-stone-500 text-xs sm:text-sm mt-0.5">
            Logged in as <strong className="text-stone-800">{user?.email}</strong>
          </p>
        </div>

        <button
          onClick={() => onNavigate("/menu")}
          className="bg-stone-900 hover:bg-stone-800 text-white text-xs font-bold px-4 py-2.5 rounded-xl flex items-center gap-1.5 shrink-0 self-start sm:self-auto"
        >
          <ShoppingBag className="w-4 h-4" /> Order More Food
        </button>
      </div>

      {/* Loading Skeleton */}
      {loadingOrders ? (
        <div className="space-y-4">
          {[1, 2].map((i) => (
            <div key={i} className="bg-white p-6 rounded-3xl border border-stone-200 animate-pulse space-y-4">
              <div className="h-6 bg-stone-200 rounded-md w-1/3" />
              <div className="h-4 bg-stone-100 rounded-md w-full" />
              <div className="h-4 bg-stone-100 rounded-md w-2/3" />
            </div>
          ))}
        </div>
      ) : orders.length === 0 ? (
        /* Empty Orders State */
        <div className="bg-white rounded-3xl border border-stone-200/90 p-12 text-center space-y-4 shadow-2xs">
          <div className="w-16 h-16 rounded-3xl bg-emerald-50 text-emerald-700 flex items-center justify-center mx-auto">
            <Package className="w-8 h-8" />
          </div>
          <h3 className="text-lg font-bold text-stone-900">No Orders Placed Yet</h3>
          <p className="text-xs text-stone-500 max-w-sm mx-auto">
            You haven't placed any orders with this account yet. Choose gourmet items from our menu and place your first order!
          </p>
          <button
            onClick={() => onNavigate("/menu")}
            className="bg-emerald-700 hover:bg-emerald-800 text-white font-bold text-xs px-6 py-3 rounded-2xl shadow-xs"
          >
            Explore Menu & Place Order
          </button>
        </div>
      ) : (
        /* Render Real-time Orders */
        <div className="space-y-6">
          {orders.map((order) => (
            <motion.div
              key={order.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-white rounded-3xl border border-stone-200/90 p-6 shadow-2xs space-y-5"
            >
              {/* Order Card Top Info */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-4 border-b border-stone-100 gap-2">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-black text-stone-900 text-base">{order.id}</span>
                    <span className="bg-stone-100 text-stone-600 font-semibold text-[11px] px-2.5 py-0.5 rounded-md">
                      {new Date(order.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                    </span>
                  </div>
                  <p className="text-xs text-stone-400 mt-0.5 flex items-center gap-1">
                    <MapPin className="w-3.5 h-3.5 text-stone-400" /> {order.deliveryAddress || "Standard Home Address"}
                  </p>
                </div>

                <div className="flex items-center gap-2">
                  <span className="bg-emerald-100 text-emerald-900 font-bold text-xs px-3 py-1 rounded-full flex items-center gap-1.5">
                    <Truck className="w-3.5 h-3.5 text-emerald-600" /> {order.status || "Preparing"}
                  </span>
                </div>
              </div>

              {/* Order Items List */}
              <div className="space-y-3">
                {order.items.map((item) => (
                  <div key={item.id} className="flex items-center justify-between text-xs sm:text-sm">
                    <div className="flex items-center gap-3">
                      <img
                        src={item.menuItem.image}
                        alt={item.menuItem.name}
                        className="w-10 h-10 rounded-xl object-cover border border-stone-100"
                      />
                      <div>
                        <span className="font-bold text-stone-900">{item.menuItem.name}</span>
                        <span className="text-stone-400 text-xs block">
                          ${item.menuItem.price.toFixed(2)} × {item.quantity}
                        </span>
                      </div>
                    </div>
                    <span className="font-bold text-stone-800">
                      ${(item.menuItem.price * item.quantity).toFixed(2)}
                    </span>
                  </div>
                ))}
              </div>

              {/* Breakdown & Totals */}
              <div className="pt-4 border-t border-stone-100 flex justify-between items-center text-xs">
                <div className="text-stone-500">
                  <span>Est. Delivery: <strong>{order.estimatedDelivery || "25-35 mins"}</strong></span>
                </div>
                <div className="text-right">
                  <span className="text-stone-400 text-[11px] block">Total Amount</span>
                  <span className="text-lg font-black text-emerald-800">${order.total.toFixed(2)}</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      )}
    </div>
  );
};
