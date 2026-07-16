import { configureStore } from '@reduxjs/toolkit';
import authReducer from './slices/authSlice';
import productReducer from './slices/productSlice';
import cartReducer from './slices/cartSlice';
import orderReducer from './slices/orderSlice';
import adminReducer from './slices/adminSlice';

export const store = configureStore({
  reducer: {
    auth: authReducer,
    products: productReducer,
    cart: cartReducer,
    order: orderReducer,
    admin: adminReducer,
  },
});

// store.subscribe(() => {
//   localStorage.setItem('cartItems', JSON.stringify(store.getState().cart.items));
// });

store.subscribe(() => {
  const items = store.getState().cart?.items || [];

  localStorage.setItem(
    'cartItems',
    JSON.stringify(items)
  );
});

const loadCartFromStorage = () => {
  try {
    const data = localStorage.getItem('cartItems');
    return data ? JSON.parse(data) : [];
  } catch {
    return [];
  }
};