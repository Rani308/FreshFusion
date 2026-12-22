
 
// Import React library to create React components
import React from "react";

// Import AboutUs.css file for styling the About Us page
import "./AboutUs.css";

// Create AboutUs functional component
function AboutUs() {

  // return is used to display JSX content on the webpage
  return (

    // Main div contains the entire About Us page
    <div className="about-page">

      {/* Hero Section - First section displayed on About Us page */}
      <section className="about-hero">

        {/* Left side - Contains heading, description and button */}
        <div className="about-hero-text">

          {/* Small welcome heading */}
          <span>WELCOME TO FRESHFUSION</span>

          {/* Main heading of About Us page */}
          <h1>
            Freshness is our

            {/* strong makes the text bold */}
            <strong> promise to you.</strong>
          </h1>

          {/* Description about FreshFusion */}
          <p>
            Bringing farm-fresh vegetables, quality meat
            and fresh seafood directly to your doorstep.
            Eat fresh, live healthy and enjoy every day!
          </p>

          {/* Button to scroll down to About Story section */}
          <button
            onClick={() =>

              // getElementById finds an HTML element using its ID
              // about-story is the ID of About Story section
              document.getElementById("about-story").scrollIntoView({

                // Smoothly scrolls to the selected section
                behavior: "smooth"

              })
            }
          >

            {/* Button text */}
            Explore Our Story →

          </button>

        </div>

        {/* Right side - Displays hero image */}
        <div className="about-hero-image">

          {/* img tag displays an image using its URL */}
          <img
            src="https://images.unsplash.com/photo-1542838132-92c53300491e?w=900"

            // alt provides alternative text if image cannot load
            alt="Fresh vegetables"
          />

        </div>

      </section>

      {/* About Story Section - Explains about FreshFusion */}
      <section className="about-story" id="about-story">

        {/* Left side - Displays healthy food image */}
        <div className="story-image">

          <img
            src="https://images.unsplash.com/photo-1540420773420-3366772f4999?w=800"
            alt="Healthy fresh food"
          />

        </div>

        {/* Right side - Contains About FreshFusion information */}
        <div className="story-content">

          {/* Small section heading */}
          <span>ABOUT FRESHFUSION</span>

          {/* Main heading */}
          <h2>Fresh Food. Happy Homes.</h2>

          {/* First paragraph about the company */}
          <p>
            Welcome to FreshFusion! We believe fresh food
            makes life healthier and happier.
          </p>

          {/* Second paragraph about the company */}
          <p>
            We bring fresh vegetables, quality non-vegetarian
            products and seafood together in one place.
            Our goal is to make your shopping experience
            simple, convenient and enjoyable.
          </p>

        </div>

      </section>

      {/* Mission and Vision Section */}
      <section className="mission-vision">

        {/* Section heading */}
        <h2>Our Mission & Vision</h2>

        {/* Container holds two cards */}
        <div className="mv-container">

          {/* First card - Mission */}
          <div className="mv-card">

            {/* Mission icon */}
            <div className="mv-icon">🎯</div>

            {/* Mission heading */}
            <h3>Our Mission</h3>

            {/* Mission description */}
            <p>
              To provide fresh and quality food products
              at affordable prices with convenient
              doorstep delivery.
            </p>

          </div>

          {/* Second card - Vision */}
          <div className="mv-card">

            {/* Vision icon */}
            <div className="mv-icon">🌟</div>

            {/* Vision heading */}
            <h3>Our Vision</h3>

            {/* Vision description */}
            <p>
              To become a trusted fresh food destination
              by delivering quality products and
              creating healthy lifestyles.
            </p>

          </div>

        </div>

      </section>

      {/* Why Choose Us Section */}
      <section className="why-choose">

        {/* Section heading */}
        <h2>Why Choose FreshFusion?</h2>

        {/* Container holds three product/service cards */}
        <div className="choose-container">

          {/* First card - Fresh Vegetables */}
          <div className="choose-card">

            {/* Vegetable image */}
            <img
              src="https://images.unsplash.com/photo-1542838132-92c53300491e?w=500"
              alt="Fresh vegetables"
            />

            {/* Card heading */}
            <h3>Fresh Vegetables</h3>

            {/* Card description */}
            <p>Farm-fresh vegetables for healthy living.</p>

          </div>

          {/* Second card - Quality Meat */}
          <div className="choose-card">

            {/* Meat image */}
            <img
              src="https://images.unsplash.com/photo-1607623814075-e51df1bdc82f?w=500"
              alt="Fresh meat"
            />

            {/* Card heading */}
            <h3>Quality Meat</h3>

            {/* Card description */}
            <p>Quality non-vegetarian products.</p>

          </div>

          {/* Third card - Fresh Seafood */}
          <div className="choose-card">

            {/* Fish image */}
            <img
              src="https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?w=500"
              alt="Fresh fish"
            />

            {/* Card heading */}
            <h3>Fresh Seafood</h3>

            {/* Card description */}
            <p>Fresh seafood for delicious meals.</p>

          </div>

        </div>

      </section>

      {/* Footer Section - Displays at the bottom of About Us page */}
      <section className="about-footer">

        {/* Website name */}
        <h2>🌿 FreshFusion</h2>

        {/* Footer description */}
        <p>Freshness at Your Doorstep!</p>

        {/* Available product categories */}
        <p>Fresh Vegetables | Quality Meat | Fresh Seafood</p>

        {/* Copyright information */}
        <p>© 2026 FreshFusion. All Rights Reserved.</p>

      </section>

    </div>
  );
}

// Export AboutUs component to use it in App.jsx
export default AboutUs;
