import React, { useState } from "react";
import { useAppDispatch, useAppSelector } from "../store";
import {
  removeFromCart,
  updateQuantity,
  clearCart,
  applyDiscountCode,
  clearDiscount,
} from "../store/cartSlice";
import { useAuth } from "../context/AuthContext";
import { createOrderInFirestore } from "../lib/firebase";
import { ShoppingBag, Trash2, Plus, Minus, Tag, Check, RefreshCw, MapPin, CreditCard, ArrowRight, ShieldCheck } from "lucide-react";

interface CheckoutProps {
  onNavigate: (path: string) => void;
}

export const Checkout: React.FC<CheckoutProps> = ({ onNavigate }) => {
  const dispatch = useAppDispatch();
  const { items, discountCode, discountPercent, isApplyingDiscount, discountError } = useAppSelector(
    (state) => state.cart
  );
  const { user } = useAuth();

  const [promoInput, setPromoInput] = useState("");
  const [address, setAddress] = useState("123 Gourmet Ave, Innovation City, CA");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [orderError, setOrderError] = useState<string | null>(null);

  // Financial calculations
  const subtotal = items.reduce((sum, item) => sum + item.menuItem.price * item.quantity, 0);
  const discountValue = (subtotal * discountPercent) / 100;
  const deliveryFee = subtotal > 0 ? 3.99 : 0;
  const tax = (subtotal - discountValue) * 0.08;
  const total = Math.max(0, subtotal - discountValue + deliveryFee + tax);

  const handleApplyPromo = (codeToApply?: string) => {
    const targetCode = codeToApply || promoInput;
    if (!targetCode.trim()) return;
    dispatch(applyDiscountCode(targetCode));
  };

  const handlePlaceOrder = async () => {
    if (items.length === 0) return;

    if (!user) {
      onNavigate("/auth");
      return;
    }

    setIsSubmitting(true);
    setOrderError(null);

    try {
      // Store confirmed order in Firestore orders collection
      await createOrderInFirestore({
        userId: user.uid,
        userEmail: user.email,
        items,
        subtotal,
        discount: discountValue,
        deliveryFee,
        tax,
        total,
        status: "Preparing",
        deliveryAddress: address,
      });

      // Clear cart state in Redux
      dispatch(clearCart());

      // Redirect to Order History page to see real-time order via onSnapshot()
      onNavigate("/history");
    } catch (err: any) {
      setOrderError(err.message || "Failed to confirm order.");
    } finally {
      setIsSubmitting(false);
    }
  };

  if (items.length === 0) {
    return (
      <div id="checkout-empty-state" className="max-w-xl mx-auto my-12 bg-white rounded-3xl p-12 border border-stone-200 text-center space-y-4 shadow-2xs">
        <div className="w-16 h-16 rounded-3xl bg-emerald-50 text-emerald-700 flex items-center justify-center mx-auto">
          <ShoppingBag className="w-8 h-8" />
        </div>
        <h2 className="text-xl font-bold text-stone-900">Your Cart is Empty</h2>
        <p className="text-xs text-stone-500 max-w-sm mx-auto">
          Looks like you haven't added any delicious food items to your cart yet. Browse our GraphQL menu and add your favorite dishes!
        </p>
        <button
          onClick={() => onNavigate("/menu")}
          className="bg-emerald-700 hover:bg-emerald-800 text-white font-bold text-xs px-6 py-3 rounded-2xl shadow-xs"
        >
          Explore Menu
        </button>
      </div>
    );
  }

  return (
    <div id="checkout-page-container" className="max-w-5xl mx-auto space-y-8">
      {/* Title */}
      <div className="bg-white p-6 sm:p-8 rounded-3xl border border-stone-200/90 shadow-2xs">
        <div className="flex items-center gap-2 mb-1">
          <span className="bg-emerald-100 text-emerald-800 text-[11px] font-bold px-2.5 py-0.5 rounded-full uppercase">
            Redux Cart & Redux Thunk State
          </span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-black text-stone-900 tracking-tight">Checkout Summary</h1>
        <p className="text-stone-500 text-xs sm:text-sm mt-0.5">
          Review your order, apply discount codes via Redux Thunk, and confirm order to Firestore.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left Column: Cart Items List */}
        <div className="lg:col-span-2 space-y-4">
          <div className="bg-white p-6 rounded-3xl border border-stone-200/90 shadow-2xs space-y-4">
            <div className="flex justify-between items-center pb-3 border-b border-stone-100">
              <h2 className="font-bold text-stone-900 text-base">Cart Items ({items.length})</h2>
              <button
                onClick={() => dispatch(clearCart())}
                className="text-xs text-rose-600 hover:text-rose-700 font-semibold"
              >
                Clear Cart
              </button>
            </div>

            <div className="divide-y divide-stone-100">
              {items.map((item) => (
                <div key={item.id} className="py-4 flex items-center justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <img
                      src={item.menuItem.image}
                      alt={item.menuItem.name}
                      className="w-14 h-14 rounded-2xl object-cover border border-stone-100"
                    />
                    <div>
                      <h3 className="font-bold text-stone-900 text-sm">{item.menuItem.name}</h3>
                      <p className="text-xs text-stone-500">${item.menuItem.price.toFixed(2)} each</p>
                    </div>
                  </div>

                  {/* Quantity Actions */}
                  <div className="flex items-center gap-3">
                    <div className="flex items-center border border-stone-200 rounded-xl bg-stone-50 p-1">
                      <button
                        onClick={() =>
                          dispatch(updateQuantity({ id: item.id, quantity: item.quantity - 1 }))
                        }
                        className="p-1 text-stone-600 hover:text-stone-900 rounded-lg hover:bg-stone-200"
                      >
                        <Minus className="w-3.5 h-3.5" />
                      </button>
                      <span className="w-8 text-center text-xs font-bold text-stone-900">
                        {item.quantity}
                      </span>
                      <button
                        onClick={() =>
                          dispatch(updateQuantity({ id: item.id, quantity: item.quantity + 1 }))
                        }
                        className="p-1 text-stone-600 hover:text-stone-900 rounded-lg hover:bg-stone-200"
                      >
                        <Plus className="w-3.5 h-3.5" />
                      </button>
                    </div>

                    <span className="font-black text-stone-900 text-sm w-16 text-right">
                      ${(item.menuItem.price * item.quantity).toFixed(2)}
                    </span>

                    <button
                      onClick={() => dispatch(removeFromCart(item.id))}
                      className="p-1.5 text-stone-400 hover:text-rose-600 rounded-lg transition-colors"
                      title="Remove item"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Delivery Address */}
          <div className="bg-white p-6 rounded-3xl border border-stone-200/90 shadow-2xs space-y-3">
            <h3 className="font-bold text-stone-900 text-sm flex items-center gap-2">
              <MapPin className="w-4 h-4 text-emerald-700" /> Delivery Address
            </h3>
            <input
              type="text"
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              className="w-full bg-stone-50 border border-stone-200 rounded-2xl px-4 py-2.5 text-xs sm:text-sm text-stone-800 focus:outline-none focus:ring-2 focus:ring-emerald-600"
              placeholder="Enter your street delivery address..."
            />
          </div>
        </div>

        {/* Right Column: Redux Thunk Promo Code & Payment Breakdown */}
        <div className="space-y-4">
          <div className="bg-white p-6 rounded-3xl border border-stone-200/90 shadow-2xs space-y-5">
            <h2 className="font-bold text-stone-900 text-base">Payment Summary</h2>

            {/* Redux Thunk Async Promo Code Section */}
            <div className="space-y-2">
              <label className="text-xs font-semibold text-stone-700 flex items-center gap-1.5">
                <Tag className="w-3.5 h-3.5 text-emerald-700" /> Promo Code (Redux Thunk Async)
              </label>

              {discountCode ? (
                <div className="bg-emerald-50 border border-emerald-200 p-3 rounded-2xl flex items-center justify-between">
                  <div>
                    <span className="font-bold text-emerald-900 text-xs">{discountCode} Applied</span>
                    <span className="text-[11px] text-emerald-700 block">({discountPercent}% Discount)</span>
                  </div>
                  <button
                    onClick={() => dispatch(clearDiscount())}
                    className="text-xs font-bold text-rose-600 hover:text-rose-700"
                  >
                    Remove
                  </button>
                </div>
              ) : (
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={promoInput}
                    onChange={(e) => setPromoInput(e.target.value)}
                    placeholder="e.g. TASTY20"
                    className="flex-1 bg-stone-50 border border-stone-200 rounded-xl px-3.5 py-2 text-xs text-stone-800 uppercase focus:outline-none focus:ring-2 focus:ring-emerald-600"
                  />
                  <button
                    onClick={() => handleApplyPromo()}
                    disabled={isApplyingDiscount || !promoInput.trim()}
                    className="bg-stone-900 hover:bg-stone-800 disabled:opacity-50 text-white font-bold px-4 py-2 rounded-xl text-xs flex items-center gap-1 transition-all shrink-0"
                  >
                    {isApplyingDiscount ? (
                      <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                    ) : (
                      "Apply"
                    )}
                  </button>
                </div>
              )}

              {discountError && (
                <p className="text-[11px] text-rose-600 font-medium">{discountError}</p>
              )}

              {/* Sample Code Pills */}
              <div className="flex flex-wrap gap-1.5 pt-1">
                {["TASTY20", "AIHUNGRY15", "FREESHIP"].map((code) => (
                  <button
                    key={code}
                    onClick={() => {
                      setPromoInput(code);
                      handleApplyPromo(code);
                    }}
                    className="text-[10px] font-bold bg-stone-100 hover:bg-emerald-50 hover:text-emerald-700 text-stone-600 px-2.5 py-1 rounded-md transition-colors"
                  >
                    {code}
                  </button>
                ))}
              </div>
            </div>

            {/* Calculations Breakdown */}
            <div className="space-y-2 pt-3 border-t border-stone-100 text-xs text-stone-600">
              <div className="flex justify-between">
                <span>Subtotal</span>
                <span className="font-semibold text-stone-800">${subtotal.toFixed(2)}</span>
              </div>

              {discountValue > 0 && (
                <div className="flex justify-between text-emerald-700 font-semibold">
                  <span>Discount ({discountPercent}%)</span>
                  <span>-${discountValue.toFixed(2)}</span>
                </div>
              )}

              <div className="flex justify-between">
                <span>Delivery Fee</span>
                <span className="font-semibold text-stone-800">${deliveryFee.toFixed(2)}</span>
              </div>

              <div className="flex justify-between">
                <span>Est. Tax (8%)</span>
                <span className="font-semibold text-stone-800">${tax.toFixed(2)}</span>
              </div>

              <div className="flex justify-between pt-3 border-t border-stone-200 text-base font-black text-stone-900">
                <span>Total Due</span>
                <span className="text-emerald-800">${total.toFixed(2)}</span>
              </div>
            </div>

            {orderError && (
              <p className="text-xs text-rose-600 bg-rose-50 p-3 rounded-xl border border-rose-200 font-medium">
                {orderError}
              </p>
            )}

            {/* Confirm & Store Order Button */}
            <button
              id="confirm-place-order-btn"
              onClick={handlePlaceOrder}
              disabled={isSubmitting}
              className="w-full bg-emerald-700 hover:bg-emerald-800 disabled:opacity-50 text-white font-bold py-3.5 rounded-2xl text-sm shadow-md transition-all flex items-center justify-center gap-2 active:scale-95"
            >
              {isSubmitting ? (
                <>
                  <RefreshCw className="w-4 h-4 animate-spin" /> Storing in Firestore...
                </>
              ) : user ? (
                <>
                  <CreditCard className="w-4 h-4" /> Place Order (${total.toFixed(2)})
                </>
              ) : (
                <>
                  <ArrowRight className="w-4 h-4" /> Sign In & Place Order
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
