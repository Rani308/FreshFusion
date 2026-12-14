
import { createSlice } from "@reduxjs/toolkit";

let cartSlice = createSlice({
  name: "cart",

  initialState: [],

  reducers: {

    // Add product to cart
    addToCart: (state, action) => {

      let existingItem = state.find(
        (item) => item.name === action.payload.name
      );

      if (existingItem) {
        existingItem.quantity += 1;
      } else {
        let finalObject = {
          ...action.payload,
          quantity: 1
        };

        state.push(finalObject);
      }
    },

    // Remove product
    removeFromCart: (state, action) => {

      let itemindex = state.findIndex(
        (item) => item.name === action.payload.name
      );

      if (itemindex !== -1) {
        state.splice(itemindex, 1);
      }
    },

    // Increase quantity
    incrementCart: (state, action) => {

      let item = state.find(
        (item) => item.name === action.payload.name
      );

      if (item) {
        item.quantity += 1;
      }
    },

    // Decrease quantity
    decrementCart: (state, action) => {

      let itemindex = state.findIndex(
        (item) => item.name === action.payload.name
      );

      if (itemindex !== -1) {

        if (state[itemindex].quantity > 1) {
          state[itemindex].quantity -= 1;
        } else {
          state.splice(itemindex, 1);
        }

      }
    },

    // Clear entire cart
    clearCart: () => {
      return [];
    }

  }
});

// Export actions
export const {
  addToCart,
  removeFromCart,
  incrementCart,
  decrementCart,
  clearCart
} = cartSlice.actions;

// Export reducer
export default cartSlice.reducer;
