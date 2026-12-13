import React from "react";
import { useSelector, useDispatch } from "react-redux";
import {
  removeFromCart,
  addToCart,
  decreaseQuantity
} from "./CartSlice";
import "./Cart.css";

function Cart() {
  const cartItems = useSelector((state) => state.cart);
  const dispatch = useDispatch();

  const getPrice = (price) => {
    return Number(String(price).replace(/[^\d.]/g, "")) || 0;
  };

  const totalAmount = cartItems.reduce((total, item) => {
    return total + getPrice(item.price) * (item.cartQuantity || 1);
  }, 0);

  return (
    <div className="cart-container">

      <h1>🛒 My Shopping Cart</h1>
      <p className="cart-subtitle">
        Your fresh picks, all in one place!
      </p>

      {cartItems.length === 0 ? (
        <div className="empty-cart">
          <div className="empty-icon">🛒</div>
          <h2>Your Cart is Empty!</h2>
          <p>Discover fresh products and add them to your cart.</p>
        </div>
      ) : (
        <>
          <div className="cart-items">

            {cartItems.map((item, index) => {
              const price = getPrice(item.price);
              const quantity = item.cartQuantity || 1;

              return (
                <div className="cart-item" key={item.id ?? item.name ?? index}>

                  <div className="cart-product-info">
                    <h3>{item.name}</h3>
                    <p className="cart-price">Price: ₹{price}</p>

                    {typeof item.quantity === "string" && (
                      <p className="package-size">
                        Package Size: {item.quantity}
                      </p>
                    )}

                    <p className="subtotal">
                      Subtotal: ₹{price * quantity}
                    </p>
                  </div>

                  <div className="quantity-controls">
                    <button
                      onClick={() =>
                        dispatch(decreaseQuantity(item.name))
                      }
                    >
                      −
                    </button>

                    <span>{quantity}</span>

                    <button
                      onClick={() => dispatch(addToCart(item))}
                    >
                      +
                    </button>
                  </div>

                  <button
                    className="remove-btn"
                    onClick={() =>
                      dispatch(removeFromCart(item.name))
                    }
                  >
                    Remove
                  </button>

                </div>
              );
            })}

          </div>

          <div className="cart-summary">
            <h2>Order Summary</h2>
            <h3>Total Amount: ₹{totalAmount}</h3>
            <button className="checkout-btn">
              Proceed to Checkout →
            </button>
          </div>
        </>
      )}

    </div>
  );
}

export default Cart;