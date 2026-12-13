import React from "react";
import { Link } from "react-router-dom";
import "./Home.css";

function Home() {
  return (
    <div className="fresh-home">

      {/* Hero Section */}
      <section className="fresh-hero">
        <div className="hero-text">
          <span className="eyebrow">
            — FRESHNESS DELIVERED —
          </span>

          <h1>
            A little fresher.
            <span>A lot more delicious.</span>
          </h1>

          <p>
            Fresh vegetables, quality meat and everyday
            favourites, picked with care and delivered
            fresh to your door.
          </p>

          <Link to="/veg" className="primary-btn">
            Explore Fresh Picks →
          </Link>
        </div>

        <div className="hero-image">
          <img
            src="https://images.unsplash.com/photo-1542838132-92c53300491e?w=1000"
            alt="Fresh vegetables"
          />
          <div className="image-badge">
            🌿 Fresh & Natural
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section className="categories-section">

        <div className="section-heading">
          <span className="eyebrow">
            SHOP YOUR FAVOURITES
          </span>

          <h2>Fresh picks for every plate.</h2>

          <p>
            Choose your favourites and bring freshness home.
          </p>
        </div>

        <div className="category-grid">

          {/* Veg */}
          <Link to="/veg" className="category-card">
            <img
              src="https://images.unsplash.com/photo-1540420773420-3366772f4999?w=900"
              alt="Fresh vegetables"
            />

            <div className="category-info">
              <span>FRESH FROM THE FARM</span>
              <h3>Vegetables</h3>

              <p>
                Explore fresh greens, roots and everyday favourites.
              </p>

              <strong>Explore Veggies →</strong>
            </div>
          </Link>

          {/* Non Veg */}
          <Link to="/nonveg" className="category-card">
            <img
              src="https://images.unsplash.com/photo-1607623814075-e51df1bdc82f?w=900"
              alt="Quality meat"
            />

            <div className="category-info">
              <span>QUALITY PICKS</span>
              <h3>Meat & More</h3>

              <p>
                Browse chicken, mutton and seafood favourites.
              </p>

              <strong>Explore Non-Veg →</strong>
            </div>
          </Link>

        </div>
      </section>

      {/* Promise Section */}
      <section className="promise-section">

        <div className="promise-item">
          <span>🍃</span>
          <div>
            <h3>Picked with Care</h3>
            <p>
              Fresh products chosen for your everyday needs.
            </p>
          </div>
        </div>

        <div className="promise-item">
          <span>💚</span>
          <div>
            <h3>Handled Thoughtfully</h3>
            <p>
              Your order is packed with care to maintain quality.
            </p>
          </div>
        </div>

        <div className="promise-item">
          <span>🚚</span>
          <div>
            <h3>Made for Real Life</h3>
            <p>
              Freshness delivered to your door, conveniently.
            </p>
          </div>
        </div>

      </section>

      {/* Welcome Section */}
      <section className="welcome-section">

        <div className="welcome-text">
          <span className="eyebrow">
            — THE FOOD FOR A GREAT DAY —
          </span>

          <h2>Good food should feel good.</h2>

          <p>
            We keep care at the centre of every order,
            from choosing your food to getting it
            delivered fresh to your home.
          </p>

          <Link to="/veg" className="secondary-btn">
            Shop Now →
          </Link>
        </div>

        <div className="welcome-image">
          <img
            src="https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=1000"
            alt="Healthy fresh food bowl"
          />
        </div>

      </section>

      {/* Footer */}
      <footer className="fresh-footer">

        <div className="footer-content">

          <div>
            <h2>🍃 FreshFusion</h2>
            <p>Freshness at Your Doorstep</p>
          </div>

          <p>
            Fresh Vegetables | Quality Meat | Fast Delivery
          </p>

        </div>

        <div className="footer-bottom">
          © 2026 FreshFusion. All rights reserved.

          <span>
            Made with ❤️ for fresh food lovers
          </span>
        </div>

      </footer>

    </div>
  );
}

export default Home;