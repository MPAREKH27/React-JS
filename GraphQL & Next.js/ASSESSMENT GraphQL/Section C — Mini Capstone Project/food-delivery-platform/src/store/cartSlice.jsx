import { createSlice, createAsyncThunk, PayloadAction } from "@reduxjs/toolkit";
import { CartItem, CartState, MenuItem } from "../types";

const initialState: CartState = {
  items: [],
  discountCode: null,
  discountPercent: 0,
  discountAmount: 0,
  isApplyingDiscount: false,
  discountError: null,
};

// Redux Thunk for async operation: Applying discount code via backend API
export const applyDiscountCode = createAsyncThunk<
  { code: string; percent: number; message: string },
  string,
  { rejectValue: string }
>(
  "cart/applyDiscountCode",
  async (code: string, { rejectWithValue }) => {
    try {
      const response = await fetch("/api/ai/discount", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ code }),
      });

      const data = await response.json();

      if (!response.ok || !data.valid) {
        return rejectWithValue(data.message || "Invalid discount code.");
      }

      return {
        code: data.code,
        percent: data.percent,
        message: data.message,
      };
    } catch (err: any) {
      return rejectWithValue(err.message || "Network error validating promo code.");
    }
  }
);

export const cartSlice = createSlice({
  name: "cart",
  initialState,
  reducers: {
    addToCart: (state, action: PayloadAction<{ menuItem: MenuItem; quantity?: number }>) => {
      const { menuItem, quantity = 1 } = action.payload;
      const existingItem = state.items.find((item) => item.id === menuItem.id);

      if (existingItem) {
        existingItem.quantity += quantity;
      } else {
        state.items.push({
          id: menuItem.id,
          menuItem,
          quantity,
        });
      }
    },
    removeFromCart: (state, action: PayloadAction<string>) => {
      state.items = state.items.filter((item) => item.id !== action.payload);
    },
    updateQuantity: (state, action: PayloadAction<{ id: string; quantity: number }>) => {
      const { id, quantity } = action.payload;
      if (quantity <= 0) {
        state.items = state.items.filter((item) => item.id !== id);
      } else {
        const item = state.items.find((i) => i.id === id);
        if (item) {
          item.quantity = quantity;
        }
      }
    },
    clearCart: (state) => {
      state.items = [];
      state.discountCode = null;
      state.discountPercent = 0;
      state.discountAmount = 0;
      state.discountError = null;
    },
    clearDiscount: (state) => {
      state.discountCode = null;
      state.discountPercent = 0;
      state.discountAmount = 0;
      state.discountError = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(applyDiscountCode.pending, (state) => {
        state.isApplyingDiscount = true;
        state.discountError = null;
      })
      .addCase(applyDiscountCode.fulfilled, (state, action) => {
        state.isApplyingDiscount = false;
        state.discountCode = action.payload.code;
        state.discountPercent = action.payload.percent;
        state.discountError = null;
      })
      .addCase(applyDiscountCode.rejected, (state, action) => {
        state.isApplyingDiscount = false;
        state.discountError = action.payload || "Failed to apply discount";
      });
  },
});

export const { addToCart, removeFromCart, updateQuantity, clearCart, clearDiscount } = cartSlice.actions;
export default cartSlice.reducer;
