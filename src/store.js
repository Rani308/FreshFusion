
// Import configureStore from Redux Toolkit.
// configureStore is used to create the Redux store.
import { configureStore } from "@reduxjs/toolkit";

// Import the reducer from CartSlice.js.
// This reducer manages the cart data.
import cartReducers from "./CartSlice";

// Create the Redux store.
const store = configureStore({

  // reducer is used to manage the global state.
  reducer: {

    // cart is the name of the global state.
    // cartReducers contains the logic to update cart data.
    cart: cartReducers

  }

});

// Export the store so other files can use it.
export default store;
