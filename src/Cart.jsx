
// Import React library to create React components
import React from "react";

// useSelector is used to access Redux global state
// useDispatch is used to send actions to Redux store
import { useSelector, useDispatch } from "react-redux";

// Import CSS file to apply styles to Cart component
import "./Cart.css";

// Import ToastContainer to display notifications
// Import toast to show success, error and information messages
import { ToastContainer, toast } from "react-toastify";

// Import Toastify default CSS for notification styling
import "react-toastify/dist/ReactToastify.css";

// Import Redux actions from CartSlice
import {
  removeFromCart, // Removes a product from cart
  incrementCart,  // Increases product quantity by 1
  decrementCart,  // Decreases product quantity by 1
  clearCart       // Removes all products from cart
} from "./CartSlice";

// Import QRCode component to generate payment QR code
import QRCode from "react-qr-code";

// Create Cart functional component
function Cart() {

  // Access cart data from Redux global state
  // globalState.cart means cart data inside Redux store
  // If cart is undefined, use an empty array []
  let cartItems = useSelector((globalState) => globalState.cart || []);

  // Calculate total amount of all products in cart
  // reduce() takes each product one by one
  // total stores the previous calculated amount
  // item.price * item.quantity gives each product's total price
  let totalAmount = cartItems.reduce(
    (total, item) => total + (item.price * item.quantity),
    0
  );

  // useDispatch is used to send actions to Redux store
  let dispatch = useDispatch();

  // Return displays the HTML-like JSX structure
  return (

    // Main container for the entire cart page
    <div className="cart-container">

      {/* Display cart heading */}
      <h1>🛒 My Cart Details</h1>

      {/* Display toast notifications at the top-right corner */}
      <ToastContainer position="top-right" autoClose={3000} />

      {/* Button to clear all products from cart */}
      <button
        onClick={() => {

          // Dispatch clearCart action to Redux store
          dispatch(clearCart());

          // Display error-style notification
          toast.error("Cart Cleared!");
        }}
      >
        Clear Cart
      </button>

      {/* Check whether cart is empty or not */}
      {cartItems.length === 0 ? (

        // If cart is empty, display this message
        <h2>Your Cart is Empty!</h2>

      ) : (

        // If cart contains products, display each product
        // map() loops through every product in cartItems
        cartItems.map((item) => (

          // Create one div for each product
          // key uniquely identifies each product in React
          <div className="cart-item" key={item.id ?? item.name}>

            {/* Display product name */}
            <h3>Product Name: {item.name}</h3>

            {/* Display product price */}
            <h3>Price: ₹{item.price}</h3>

            {/* Display product quantity */}
            <h3>Quantity: {item.quantity}</h3>

            {/* Calculate and display total price of this product */}
            <h3>
              Total Price: ₹
              {Number(String(item.price).replace(/[^\d.]/g, "")) *
                item.quantity}
            </h3>

            {/* Remove button */}
            <button
              onClick={() => {

                // Send removeFromCart action to Redux store
                // Pass the selected product as an argument
                dispatch(removeFromCart(item));

                // Display product removed notification
                toast.error(
                  `Product ${item.name} removed successfully!`
                );
              }}
            >
              Remove
            </button>

            {/* Increase quantity button */}
            <button
              onClick={() => {

                // Increase selected product quantity
                dispatch(incrementCart(item));

                // Display success notification
                toast.success(
                  `${item.name} quantity increased!`
                );
              }}
            >
              +
            </button>

            {/* Decrease quantity button */}
            <button
              onClick={() => {

                // Decrease selected product quantity
                dispatch(decrementCart(item));

                // Display information notification
                toast.info(
                  `${item.name} quantity decreased!`
                );
              }}
            >
              -
            </button>

          </div>

        ))

      )}

      {/* Display the final total amount of all products */}
      <h1>The total Amount ₹{totalAmount}</h1>

      {/* Generate QR code for UPI payment */}
      {/* QR code contains UPI ID, store name, amount and currency */}
      <QRCode
        value={`upi://pay?pa=9014796620-2@ybl&pn=AdushaRaniStore&am=${totalAmount.toFixed(2)}&cu=INR`}
      />

    </div>
  );
}

// Export Cart component so other files can import and use it
export default Cart;
