import { createSlice } from "@reduxjs/toolkit";

const cartSlice = createSlice({
  name: "cart",
  initialState: [],
  reducers: {
    addToCart: (state, action) => {
      const product = action.payload;

      const existingItem = state.find(
        (item) =>
          item.id === product.id &&
          item.id !== undefined
      ) || state.find(
        (item) => item.name === product.name
      );

      if (existingItem) {
        existingItem.cartQuantity =
          (existingItem.cartQuantity || 1) + 1;
      } else {
        state.push({
          ...product,
          cartQuantity: 1
        });
      }
    },

    removeFromCart: (state, action) => {
      return state.filter(
        (item) => item.name !== action.payload
      );
    },

    decreaseQuantity: (state, action) => {
      const item = state.find(
        (product) => product.name === action.payload
      );

      if (item && item.cartQuantity > 1) {
        item.cartQuantity -= 1;
      }
    }
  }
});

export const {
  addToCart,
  removeFromCart,
  decreaseQuantity
} = cartSlice.actions;

export default cartSlice.reducer;