
import React from "react";
import { useSelector, useDispatch } from "react-redux";
import "./Cart.css";

import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

import {
  removeFromCart,
  incrementCart,
  decrementCart,
  clearCart
} from "./CartSlice";

function Cart() {
  let cartItems = useSelector((globalState) => globalState.cart || []);
  let dispatch = useDispatch();

  return (
    <div className="cart-container">

      <h1>🛒 My Cart Details</h1>

      <ToastContainer position="top-right" autoClose={3000} />

      <button
        onClick={() => {
          dispatch(clearCart());
          toast.error("Cart Cleared!");
        }}
      >
        Clear Cart
      </button>

      {cartItems.length === 0 ? (
        <h2>Your Cart is Empty!</h2>
      ) : (

        cartItems.map((item) => (

          <div className="cart-item" key={item.id ?? item.name}>

            <h3>Product Name: {item.name}</h3>

            <h3>Price: ₹{item.price}</h3>

            <h3>Quantity: {item.quantity}</h3>

            <h3>
              Total Price: ₹
              {Number(String(item.price).replace(/[^\d.]/g, "")) *
                item.quantity}
            </h3>

            <button
              onClick={() => {
                dispatch(removeFromCart(item));
                toast.error(
                  `Product ${item.name} removed successfully!`
                );
              }}
            >
              Remove
            </button>

            <button
              onClick={() => {
                dispatch(incrementCart(item));
                toast.success(
                  `${item.name} quantity increased!`
                );
              }}
            >
              +
            </button>

            <button
              onClick={() => {
                dispatch(decrementCart(item));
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

    </div>
  );
}

export default Cart;
