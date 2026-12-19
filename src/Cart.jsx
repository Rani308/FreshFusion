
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
import QRCode from "react-qr-code";

function Cart() {
  
  let cartItems = useSelector((globalState) => globalState.cart || []);

  let totalAmount = cartItems.reduce( (total, item)=> total + (item.price * item.quantity), 0);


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
              
            </button>

          </div>

        ))

      )}
      <h1>The total Amount {totalAmount} </h1>
      <QRCode value = {`upi://pay?pa=9014796620@ybl&pn=AdushaRaniStore&am=${totalAmount.toFixed(2)}&cu=INR`} />

    </div>
  );
}

export default Cart;
