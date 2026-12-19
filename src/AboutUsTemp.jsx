import React from "react";
import "./AboutUs.css";

function AboutUs() {
  return (
    <div className="about-page">

      {/* Hero Section */}
      <section className="about-hero">

        <div className="about-hero-text">
          <span>WELCOME TO FRESHFUSION</span>

          <h1>
            Freshness is our
            <strong> promise to you.</strong>
          </h1>

          <p>
            Bringing farm-fresh vegetables, quality meat
            and fresh seafood directly to your doorstep.
            Eat fresh, live healthy and enjoy every day!
          </p>

          <button
            onClick={() =>
              document.getElementById("about-story").scrollIntoView({
                behavior: "smooth"
              })
            }
          >
            Explore Our Story →
          </button>
        </div>

        <div className="about-hero-image">
          <img
            src="https://images.unsplash.com/photo-1542838132-92c53300491e?w=900"
            alt="Fresh vegetables"
          />
        </div>

      </section>

      {/* About Story */}
      <section className="about-story" id="about-story">

        <div className="story-image">
          <img
            src="https://images.unsplash.com/photo-1540420773420-3366772f4999?w=800"
            alt="Healthy fresh food"
          />
        </div>

        <div className="story-content">
          <span>ABOUT FRESHFUSION</span>

          <h2>Fresh Food. Happy Homes.</h2>

          <p>
            Welcome to FreshFusion! We believe fresh food
            makes life healthier and happier.
          </p>

          <p>
            We bring fresh vegetables, quality non-vegetarian
            products and seafood together in one place.
            Our goal is to make your shopping experience
            simple, convenient and enjoyable.
          </p>
        </div>

      </section>

      {/* Mission and Vision */}
      <section className="mission-vision">

        <h2>Our Mission & Vision</h2>

        <div className="mv-container">

          <div className="mv-card">
            <div className="mv-icon">🎯</div>
            <h3>Our Mission</h3>
            <p>
              To provide fresh and quality food products
              at affordable prices with convenient
              doorstep delivery.
            </p>
          </div>

          <div className="mv-card">
            <div className="mv-icon">🌟</div>
            <h3>Our Vision</h3>
            <p>
              To become a trusted fresh food destination
              by delivering quality products and
              creating healthy lifestyles.
            </p>
          </div>

        </div>

      </section>

      {/* Why Choose Us */}
      <section className="why-choose">

        <h2>Why Choose FreshFusion?</h2>

        <div className="choose-container">

          <div className="choose-card">
            <img
              src="https://images.unsplash.com/photo-1542838132-92c53300491e?w=500"
              alt="Fresh vegetables"
            />
            <h3>Fresh Vegetables</h3>
            <p>Farm-fresh vegetables for healthy living.</p>
          </div>

          <div className="choose-card">
            <img
              src="https://images.unsplash.com/photo-1607623814075-e51df1bdc82f?w=500"
              alt="Fresh meat"
            />
            <h3>Quality Meat</h3>
            <p>Quality non-vegetarian products.</p>
          </div>

          <div className="choose-card">
            <img
              src="https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?w=500"
              alt="Fresh fish"
            />
            <h3>Fresh Seafood</h3>
            <p>Fresh seafood for delicious meals.</p>
          </div>

        </div>

      </section>

      {/* Footer */}
      <section className="about-footer">
        <h2>🌿 FreshFusion</h2>
        <p>Freshness at Your Doorstep!</p>
        <p>Fresh Vegetables | Quality Meat | Fresh Seafood</p>
        <p>© 2026 FreshFusion. All Rights Reserved.</p>
      </section>

    </div>
  );
}

export default AboutUs;