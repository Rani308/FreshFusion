
// Import React library to create React components
import React from "react";

// Import Link from react-router-dom
// Link is used to navigate from one page to another
import { Link } from "react-router-dom";

// Import Home.css file for styling the Home page
import "./Home.css";

// Create Home functional component
function Home() {

  // return is used to display JSX content on the webpage
  return (

    // Main div contains the entire Home page
    <div className="fresh-home">

      {/* Hero Section - First section of Home page */}
      <section className="fresh-hero">

        {/* Left side - Contains heading, description and button */}
        <div className="hero-text">

          {/* Small heading above the main heading */}
          <span className="eyebrow">
            — FRESHNESS DELIVERED —
          </span>

          {/* Main heading of Home page */}
          <h1>
            A little fresher.

            {/* span is used to style the second heading line separately */}
            <span>A lot more delicious.</span>
          </h1>

          {/* Description about FreshFusion */}
          <p>
            Fresh vegetables, quality meat and everyday
            favourites, picked with care and delivered
            fresh to your door.
          </p>

          {/* Link navigates to Veg page when clicked */}
          {/* primary-btn is a CSS class for button styling */}
          <Link to="/veg" className="primary-btn">
            Explore Fresh Picks →
          </Link>

        </div>

        {/* Right side - Displays main vegetables image */}
        <div className="hero-image">

          {/* img tag displays an image using its URL */}
          <img
            src="https://images.unsplash.com/photo-1542838132-92c53300491e?w=1000"

            // Alternative text for the image
            alt="Fresh vegetables"
          />

          {/* Small badge displayed over the image */}
          <div className="image-badge">
            🌿 Fresh & Natural
          </div>

        </div>

      </section>

      {/* Categories Section - Displays product categories */}
      <section className="categories-section">

        {/* Heading container for categories section */}
        <div className="section-heading">

          {/* Small heading */}
          <span className="eyebrow">
            SHOP YOUR FAVOURITES
          </span>

          {/* Main categories heading */}
          <h2>Fresh picks for every plate.</h2>

          {/* Description */}
          <p>
            Choose your favourites and bring freshness home.
          </p>

        </div>

        {/* Container holds category cards */}
        <div className="category-grid">

          {/* First category card - Vegetables */}
          {/* Clicking this card navigates to Veg page */}
          <Link to="/veg" className="category-card">

            {/* Vegetable image */}
            <img
              src="https://images.unsplash.com/photo-1540420773420-3366772f4999?w=900"
              alt="Fresh vegetables"
            />

            {/* Information displayed inside vegetable card */}
            <div className="category-info">

              {/* Small category heading */}
              <span>FRESH FROM THE FARM</span>

              {/* Category name */}
              <h3>Vegetables</h3>

              {/* Category description */}
              <p>
                Explore fresh greens, roots and everyday favourites.
              </p>

              {/* Text indicating navigation */}
              <strong>Explore Veggies →</strong>

            </div>

          </Link>

          {/* Second category card - Non-Veg */}
          {/* Clicking this card navigates to NonVeg page */}
          <Link to="/nonveg" className="category-card">

            {/* Meat image */}
            <img
              src="https://images.unsplash.com/photo-1607623814075-e51df1bdc82f?w=900"
              alt="Quality meat"
            />

            {/* Information displayed inside Non-Veg card */}
            <div className="category-info">

              {/* Small category heading */}
              <span>QUALITY PICKS</span>

              {/* Category name */}
              <h3>Meat & More</h3>

              {/* Category description */}
              <p>
                Browse chicken, mutton and seafood favourites.
              </p>

              {/* Text indicating navigation */}
              <strong>Explore Non-Veg →</strong>

            </div>

          </Link>

        </div>

      </section>

      {/* Promise Section - Displays FreshFusion services */}
      <section className="promise-section">

        {/* First promise item */}
        <div className="promise-item">

          {/* Vegetable emoji */}
          <span>🍃</span>

          {/* First promise information */}
          <div>

            {/* Promise heading */}
            <h3>Picked with Care</h3>

            {/* Promise description */}
            <p>
              Fresh products chosen for your everyday needs.
            </p>

          </div>

        </div>

        {/* Second promise item */}
        <div className="promise-item">

          {/* Heart emoji */}
          <span>💚</span>

          {/* Second promise information */}
          <div>

            {/* Promise heading */}
            <h3>Handled Thoughtfully</h3>

            {/* Promise description */}
            <p>
              Your order is packed with care to maintain quality.
            </p>

          </div>

        </div>

        {/* Third promise item */}
        <div className="promise-item">

          {/* Delivery truck emoji */}
          <span>🚚</span>

          {/* Third promise information */}
          <div>

            {/* Promise heading */}
            <h3>Made for Real Life</h3>

            {/* Promise description */}
            <p>
              Freshness delivered to your door, conveniently.
            </p>

          </div>

        </div>

      </section>

      {/* Welcome Section - Additional information about FreshFusion */}
      <section className="welcome-section">

        {/* Left side - Contains heading, description and button */}
        <div className="welcome-text">

          {/* Small heading */}
          <span className="eyebrow">
            — THE FOOD FOR A GREAT DAY —
          </span>

          {/* Main heading */}
          <h2>Good food should feel good.</h2>

          {/* Description about FreshFusion */}
          <p>
            We keep care at the centre of every order,
            from choosing your food to getting it
            delivered fresh to your home.
          </p>

          {/* Link navigates to Veg page */}
          {/* secondary-btn is used for CSS styling */}
          <Link to="/veg" className="secondary-btn">
            Shop Now →
          </Link>

        </div>

        {/* Right side - Displays healthy food image */}
        <div className="welcome-image">

          {/* Image of healthy food bowl */}
          <img
            src="https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=1000"
            alt="Healthy fresh food bowl"
          />

        </div>

      </section>

      {/* Footer Section - Displayed at the bottom of Home page */}
      <footer className="fresh-footer">

        {/* Footer content container */}
        <div className="footer-content">

          {/* First footer division */}
          <div>

            {/* Website logo and name */}
            <h2>🍃 FreshFusion</h2>

            {/* Short website description */}
            <p>Freshness at Your Doorstep</p>

          </div>

          {/* Displays available services */}
          <p>
            Fresh Vegetables | Quality Meat | Fast Delivery
          </p>

        </div>

        {/* Bottom footer section */}
        <div className="footer-bottom">

          {/* Copyright information */}
          © 2026 FreshFusion. All rights reserved.

          {/* Website tagline */}
          <span>
            Made with ❤️ for fresh food lovers
          </span>

        </div>

      </footer>

    </div>
  );
}

// Export Home component to use it in App.jsx
export default Home;
