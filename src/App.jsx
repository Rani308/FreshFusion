import React from "react";
import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import { useSelector } from "react-redux";

import Home from "./Home.jsx";
import Veg from "./Veg.jsx";
import NonVeg from "./NonVeg.jsx";
import AboutUs from "./AboutUsTemp.jsx";
import Cart from "./Cart.jsx";

import "./App.css";

function App() {
  const cartItems = useSelector((state) => state.cart);

  const cartCount = cartItems.reduce(
    (total, item) => total + (Number(item.cartQuantity) || 1),
    0
  );

  return (
    <BrowserRouter>
      <div className="app">

        <header className="navbar">

          <Link to="/" className="logo">
            🌿 FreshFusion
          </Link>

          <nav>
            <Link to="/">Home</Link>
            <Link to="/veg">Veg</Link>
            <Link to="/nonveg">Non-Veg</Link>
            <Link to="/about">About Us</Link>

            <Link to="/cart" className="cart-link">
              Cart
              <span className="cart-count">
                {cartCount}
              </span>
            </Link>
          </nav>

        </header>

        <main>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/veg" element={<Veg />} />
            <Route path="/nonveg" element={<NonVeg />} />
            <Route path="/about" element={<AboutUs />} />
            <Route path="/cart" element={<Cart />} />
          </Routes>
        </main>

      </div>
    </BrowserRouter>
  );
}

export default App;