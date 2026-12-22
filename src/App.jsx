
// Import React library
import React from "react";

// Import React Router components
// BrowserRouter - Enables navigation between pages
// Routes - Contains all application routes
// Route - Defines a particular URL and its component
// Link - Navigates between pages without reloading
// Navigate - Redirects the user to another page
import {
  BrowserRouter,
  Routes,
  Route,
  Link,
  Navigate
} from "react-router-dom";

// Import useSelector to access Redux global state
import { useSelector } from "react-redux";

// Import Home component
import Home from "./Home.jsx";

// Import Veg component
import Veg from "./Veg.jsx";

// Import NonVeg component
import NonVeg from "./NonVeg.jsx";

// Import AboutUs component
import AboutUs from "./AboutUsTemp.jsx";

// Import Cart component
import Cart from "./Cart.jsx";

// Import Register component
import Register from "./Register.jsx";

// Import Login component
import Login from "./Login.jsx";

// Import CSS file for styling
import "./App.css";

// Create App functional component
function App() {

  // Access cart products from Redux global state
  const cartItems = useSelector((state) => state.cart);

  // Calculate total number of products in the cart
  // reduce() loops through all cart products
  // total stores the previous calculated quantity
  // item.cartQuantity gives the quantity of each product
  // Number() converts the quantity into a number
  // || 1 uses 1 if the quantity is 0 or invalid
  const cartCount = cartItems.reduce(
    (total, item) =>
      total + (Number(item.cartQuantity) || 1),
    0
  );

  // Get logged-in user details from localStorage
  // JSON.parse() converts JSON string into JavaScript object
  const user = JSON.parse(
    localStorage.getItem("loggedInUser")
  );

  // Create logout function
  const logoutLogics = () => {

    // Remove logged-in user details from localStorage
    localStorage.removeItem("loggedInUser");

    // Reload the page after logout
    window.location.reload();

  };

  // Return JSX code to display the application
  return (

    // BrowserRouter enables navigation between different pages
    <BrowserRouter>

      {/* Main container for the entire application */}
      <div className="app">

        {/* Header section contains logo and navigation links */}
        <header className="navbar">

          {/* Logo - Clicking FreshFusion opens Home page */}
          <Link to="/" className="logo">
            🌿 FreshFusion
          </Link>

          {/* Navigation section */}
          <nav>

            {/* Navigate to Home page */}
            <Link to="/">Home</Link>

            {/* Navigate to Veg page */}
            <Link to="/veg">Veg</Link>

            {/* Navigate to Non-Veg page */}
            <Link to="/nonveg">Non-Veg</Link>

            {/* Navigate to About Us page */}
            <Link to="/about">About Us</Link>

            {/* Navigate to Cart page */}
            <Link to="/cart" className="cart-link">

              {/* Display Cart text */}
              Cart

              {/* Display total number of products in cart */}
              <span className="cart-count">
                {cartCount}
              </span>

            </Link>

            {/* Navigate to Register page */}
            <Link to="/register">Register</Link>

            {/* Check whether the user is logged in or not */}
            {user ? (

              // If user is logged in, display Welcome and Logout
              <>
                <span>Welcome {user.email}</span>

                {/* Logout button */}
                <button onClick={logoutLogics}>
                  Logout
                </button>
              </>

            ) : (

              // If user is not logged in, display Login link
              <Link to="/login">Login</Link>

            )}

          </nav>

        </header>

        {/* Main section displays the selected page */}
        <main>

          {/* Routes define which component displays for each URL */}
          <Routes>

            {/* When URL is /, display Home component */}
            <Route path="/" element={<Home />} />

            {/* When URL is /veg, display Veg component */}
            <Route path="/veg" element={<Veg />} />

            {/* When URL is /nonveg, display NonVeg component */}
            <Route path="/nonveg" element={<NonVeg />} />

            {/* When URL is /about, display AboutUs component */}
            <Route path="/about" element={<AboutUs />} />

            {/* When URL is /cart, display Cart component */}
            <Route path="/cart" element={<Cart />} />

            {/* When URL is /register, display Register component */}
            <Route path="/register" element={<Register />} />

            {/* When URL is /login, display Login component */}
            <Route path="/login" element={<Login />} />

          </Routes>

        </main>

      </div>

    </BrowserRouter>
  );
}

// Export App component so it can be imported in main.jsx
export default App;
