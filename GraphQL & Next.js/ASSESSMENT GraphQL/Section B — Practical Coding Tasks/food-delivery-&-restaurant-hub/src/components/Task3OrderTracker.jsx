import React, { useState, useEffect } from 'react';
import {
  subscribeToOrders,
  addFirestoreOrder,
  deleteFirestoreOrder,
  isRealFirebaseConfigured,
} from '../firebase/config';
import { Order } from '../types';
import {
  Flame,
  PlusCircle,
  XCircle,
  Clock,
  User,
  ShoppingBag,
  Layers,
  Database,
  CheckCircle2,
  Zap,
} from 'lucide-react';

export const Task3OrderTracker: React.FC = () => {
  // Controlled form states using useState for each field
  const [customerName, setCustomerName] = useState<string>('');
  const [itemOrdered, setItemOrdered] = useState<string>('');
  const [quantity, setQuantity] = useState<number>(1);

  // Real-time synced orders list state
  const [orders, setOrders] = useState<Order[]>([]);
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const [deletingId, setDeletingId] = useState<string | null>(null);
  const [submitMessage, setSubmitMessage] = useState<string | null>(null);

  // Subscribe to Firestore 'orders' collection using onSnapshot()
  useEffect(() => {
    const unsubscribe = subscribeToOrders((updatedOrders) => {
      setOrders(updatedOrders);
    });

    return () => {
      unsubscribe();
    };
  }, []);

  // Form submission handler
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!customerName.trim() || !itemOrdered.trim() || quantity <= 0) {
      return;
    }

    setIsSubmitting(true);
    setSubmitMessage(null);

    try {
      // Writes new document to Firestore 'orders' collection
      await addFirestoreOrder(customerName.trim(), itemOrdered.trim(), quantity);

      // Reset form fields
      setCustomerName('');
      setItemOrdered('');
      setQuantity(1);

      setSubmitMessage('Order submitted! Syncing to live orders...');
      setTimeout(() => setSubmitMessage(null), 3000);
    } catch (err) {
      console.error('Error creating order:', err);
      setSubmitMessage('Failed to create order. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  // Cancel order handler calling deleteDoc() on Firestore document
  const handleCancelOrder = async (orderId: string) => {
    setDeletingId(orderId);
    try {
      // Calls deleteDoc() on corresponding Firestore document
      await deleteFirestoreOrder(orderId);
    } catch (err) {
      console.error('Error deleting order:', err);
    } finally {
      setDeletingId(null);
    }
  };

  return (
    <section id="task-3-section" className="space-y-6">
      <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-sm">
        {/* Header */}
        <div className="flex flex-wrap items-center justify-between gap-4 mb-6 pb-6 border-b border-slate-100">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-orange-50 text-orange-600 rounded-lg">
              <Flame className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-xl font-bold text-slate-900">
                Task 3: Real-Time Order Tracker with Firestore
              </h2>
              <p className="text-sm text-slate-500">
                Uses Firestore `onSnapshot()` for real-time order synchronization and `deleteDoc()` for instant cancellation.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <span
              className={`inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-full border ${
                isRealFirebaseConfigured
                  ? 'bg-emerald-50 text-emerald-800 border-emerald-200'
                  : 'bg-indigo-50 text-indigo-800 border-indigo-200'
              }`}
            >
              <Database className="w-3.5 h-3.5" />
              {isRealFirebaseConfigured
                ? 'Connected to Live Firestore'
                : 'Firestore Engine Active'}
            </span>
            <span className="inline-flex items-center gap-1 text-xs font-semibold bg-emerald-100 text-emerald-800 px-2.5 py-1.5 rounded-full">
              <Zap className="w-3 h-3 text-emerald-600" />
              onSnapshot() Live
            </span>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Left Column: Controlled Form */}
          <div className="lg:col-span-5 bg-slate-50/80 p-5 rounded-xl border border-slate-200">
            <h3 className="text-base font-bold text-slate-900 mb-4 flex items-center gap-2">
              <PlusCircle className="w-4 h-4 text-orange-600" />
              Place New Order
            </h3>

            <form id="order-form" onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1.5">
                  Customer Name
                </label>
                <div className="relative">
                  <User className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
                  <input
                    id="input-customer-name"
                    type="text"
                    required
                    placeholder="e.g. Alex Morgan"
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    className="w-full pl-9 pr-3 py-2 text-sm bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-orange-500"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1.5">
                  Item Ordered
                </label>
                <div className="relative">
                  <ShoppingBag className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
                  <input
                    id="input-item-ordered"
                    type="text"
                    required
                    placeholder="e.g. Artisan Pizza"
                    value={itemOrdered}
                    onChange={(e) => setItemOrdered(e.target.value)}
                    className="w-full pl-9 pr-3 py-2 text-sm bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-orange-500"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1.5">
                  Quantity
                </label>
                <div className="relative">
                  <Layers className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
                  <input
                    id="input-quantity"
                    type="number"
                    min="1"
                    max="99"
                    required
                    value={quantity}
                    onChange={(e) => setQuantity(Math.max(1, parseInt(e.target.value) || 1))}
                    className="w-full pl-9 pr-3 py-2 text-sm bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-orange-500"
                  />
                </div>
              </div>

              <button
                id="btn-submit-order"
                type="submit"
                disabled={isSubmitting}
                className="w-full mt-2 flex items-center justify-center gap-2 bg-orange-600 text-white text-sm font-semibold py-2.5 px-4 rounded-lg hover:bg-orange-700 active:bg-orange-800 transition-colors shadow-sm disabled:opacity-50"
              >
                <PlusCircle className="w-4 h-4" />
                {isSubmitting ? 'Writing to Firestore…' : 'Submit Order'}
              </button>

              {submitMessage && (
                <div className="p-3 bg-emerald-50 border border-emerald-200 rounded-lg text-emerald-800 text-xs flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                  <span>{submitMessage}</span>
                </div>
              )}
            </form>
          </div>

          {/* Right Column: Real-Time Synced Orders List */}
          <div className="lg:col-span-7 space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
                <Clock className="w-4 h-4 text-slate-500" />
                Live Sync Orders ({orders.length})
              </h3>
              <span className="text-xs text-slate-500">
                Auto-updated via <code className="bg-slate-100 text-slate-700 px-1.5 py-0.5 rounded font-mono">onSnapshot</code>
              </span>
            </div>

            {orders.length === 0 ? (
              <div className="text-center py-12 bg-slate-50 rounded-xl border border-dashed border-slate-200 text-slate-500">
                <ShoppingBag className="w-8 h-8 text-slate-300 mx-auto mb-2" />
                <p className="text-sm font-medium">No active orders found.</p>
                <p className="text-xs text-slate-400 mt-1">Use the form to create a new Firestore order document.</p>
              </div>
            ) : (
              <div className="space-y-3">
                {orders.map((order) => (
                  <div
                    key={order.id}
                    id={`order-card-${order.id}`}
                    className="p-4 bg-white border border-slate-200 rounded-xl shadow-sm flex items-center justify-between gap-4 transition-all hover:border-slate-300"
                  >
                    <div className="space-y-1 min-w-0">
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className="font-bold text-slate-900 text-base truncate">
                          {order.customerName}
                        </span>
                        <span className="text-xs font-mono text-slate-400 bg-slate-100 px-1.5 py-0.5 rounded">
                          {order.id}
                        </span>
                        {order.status && (
                          <span className="text-[11px] font-semibold bg-orange-100 text-orange-800 px-2 py-0.5 rounded-full">
                            {order.status}
                          </span>
                        )}
                      </div>

                      <p className="text-sm text-slate-700 font-medium">
                        {order.quantity}× <span className="text-slate-900">{order.itemOrdered}</span>
                      </p>

                      {order.createdAt && (
                        <p className="text-xs text-slate-400 flex items-center gap-1">
                          <Clock className="w-3 h-3" /> Order Placed: {order.createdAt}
                        </p>
                      )}
                    </div>

                    {/* Cancel Order Button */}
                    <button
                      id={`btn-cancel-order-${order.id}`}
                      onClick={() => handleCancelOrder(order.id)}
                      disabled={deletingId === order.id}
                      className="shrink-0 flex items-center gap-1.5 text-xs font-semibold text-rose-600 bg-rose-50 hover:bg-rose-100 border border-rose-200 hover:border-rose-300 px-3 py-2 rounded-lg transition-colors disabled:opacity-50"
                      title="Calls deleteDoc() on Firestore document"
                    >
                      <XCircle className="w-4 h-4 text-rose-500" />
                      {deletingId === order.id ? 'Cancelling…' : 'Cancel Order'}
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
