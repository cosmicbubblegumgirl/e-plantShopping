import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  items: {},
};

const cartSlice = createSlice({
  name: 'cart',
  initialState,
  reducers: {
    addItem: (state, action) => {
      const plant = action.payload;
      if (!state.items[plant.id]) {
        state.items[plant.id] = {
          ...plant,
          quantity: 1,
        };
      } else {
        state.items[plant.id].quantity += 1;
      }
    },
    updateQuantity: (state, action) => {
      const { id, change } = action.payload;

      if (!state.items[id]) {
        return;
      }

      const nextQuantity = state.items[id].quantity + change;
      if (nextQuantity > 0) {
        state.items[id].quantity = nextQuantity;
      } else {
        delete state.items[id];
      }
    },
    removeItem: (state, action) => {
      delete state.items[action.payload];
    },
    clearCart: (state) => {
      state.items = {};
    },
  },
});

export const { addItem, removeItem, updateQuantity, clearCart } = cartSlice.actions;

export const addToCart = addItem;
export const removeFromCart = removeItem;
export const increaseQuantity = (id) => updateQuantity({ id, change: 1 });
export const decreaseQuantity = (id) => updateQuantity({ id, change: -1 });

export const selectCartItems = (state) => Object.values(state.cart.items);
export const selectCartCount = (state) =>
  Object.values(state.cart.items).reduce((total, item) => total + item.quantity, 0);
export const selectCartTotal = (state) =>
  Object.values(state.cart.items).reduce((total, item) => total + item.quantity * item.price, 0);

export default cartSlice.reducer;
