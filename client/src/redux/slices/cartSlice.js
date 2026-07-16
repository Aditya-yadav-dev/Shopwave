import { createSlice } from '@reduxjs/toolkit';

const loadCartFromStorage = () => {
  try {
    const data = localStorage.getItem('cartItems');
    return data ? JSON.parse(data) : [];
  } catch {
    return [];
  }
};

const cartSlice = createSlice({
  name: 'cart',
  initialState: {
    items: loadCartFromStorage(),
    shippingAddress: {},
  },
  reducers: {
    addToCart: (state, action) => {
      const item = action.payload;
      const existItem = state.items.find((x) => x.product === item.product);

      if (existItem) {
        state.items = state.items.map((x) =>
          x.product === item.product ? item : x
        );
      } else {
        state.items.push(item);
      }
    },
    removeFromCart: (state, action) => {
      state.items = state.items.filter((x) => x.product !== action.payload);
    },
    updateQty: (state, action) => {
      const { product, qty } = action.payload;
      const item = state.items.find((x) => x.product === product);
      if (item) item.qty = qty;
    },
    saveShippingAddress: (state, action) => {
      state.shippingAddress = action.payload;
    },
    clearCart: (state) => {
      state.items = [];
    },
  },
});

export const { addToCart, removeFromCart, updateQty, saveShippingAddress, clearCart } =
  cartSlice.actions;
export default cartSlice.reducer;