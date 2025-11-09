import { configureStore } from "@reduxjs/toolkit";
import cartReducer from "../redux/slice/CartSlice";

// Load cart from localStorage
const loadCartFromLocalStorage = () => {
  try {
    const serializedCart = localStorage.getItem("cart");
    return serializedCart ? JSON.parse(serializedCart) : [];
  } catch (e) {
    console.error("Error loading cart:", e);
    return [];
  }
};

//  Save cart to localStorage
const saveCartToLocalStorage = (state) => {
  try {
    const serializedCart = JSON.stringify(state.cart);
    localStorage.setItem("cart", serializedCart);
  } catch (e) {
    console.error("Error saving cart:", e);
  }
};

// Create store
export const store = configureStore({
  reducer: {
    cart: cartReducer,
  },
  preloadedState: {
    cart: loadCartFromLocalStorage(),
  },
});

// Save state on every update
store.subscribe(() => {
  saveCartToLocalStorage(store.getState());
});
