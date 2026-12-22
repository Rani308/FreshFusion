
// Import React library and useState hook
// useState is used to manage category selection
import React, { useState } from "react";

// Import CSS file for NonVeg page styling
import "./NonVeg.css";

// Import useDispatch to send actions to Redux store
import { useDispatch } from "react-redux";

// Import addToCart action from CartSlice
import { addToCart } from "./CartSlice";

// Import toast for notifications
// Import ToastContainer to display notifications
import { toast, ToastContainer } from "react-toastify";

// Import default CSS for React Toastify notifications
import "react-toastify/dist/ReactToastify.css";

// Create NonVeg functional component
function NonVeg() {

  // useDispatch is used to send actions to Redux store
  const dispatch = useDispatch();

  // useState manages the currently selected category
  // Initially, All category is selected
  // activeCategory stores the selected category
  // setActiveCategory updates the selected category
  const [activeCategory, setActiveCategory] = useState("All");

  // Create an array containing all product categories
  const categories = ["All", "Chicken", "Mutton", "Fish", "Seafood"];

  // Create an array containing all Non-Veg products
  // Each product contains id, name, category, quantity, price and image
  const foods = [

    // Chicken products
    {
      id: 101, // Unique product ID
      name: "Fresh Chicken", // Product name
      category: "Chicken", // Product category
      quantity: "1 KG", // Product quantity
      price: 220, // Product price
      image: "https://images.unsplash.com/photo-1587593810167-a84920ea0781?w=500" // Product image URL
    },

    {
      id: 102,
      name: "Chicken Boneless",
      category: "Chicken",
      quantity: "500 Grams",
      price: 280,
      image: "https://images.unsplash.com/photo-1604503468506-a8da13d82791?w=500"
    },

    {
      id: 103,
      name: "Chicken Breast",
      category: "Chicken",
      quantity: "500 Grams",
      price: 250,
      image: "https://cdn.licious.in/catalog/OMS-ProductMerchantdising/469c9ea4-4c1a-fe2a-0f2b-7dba03860c67/original/1716980533039.png"
    },

    {
      id: 104,
      name: "Chicken Drumsticks",
      category: "Chicken",
      quantity: "500 Grams",
      price: 260,
      image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSrvHqu9NzyoNoeyCEQX6I1_8hXPJtVIvtwYKx_l_UI25M-55LFmHT_qdk&s=10"
    },

    {
      id: 105,
      name: "Chicken Wings",
      category: "Chicken",
      quantity: "500 Grams",
      price: 200,
      image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRkumjeshbtci7ZCrLcuWdQKgVkeIHt3Kans5Jtpq_tXA&s"
    },

    {
      id: 106,
      name: "Chicken Liver",
      category: "Chicken",
      quantity: "250 Grams",
      price: 100,
      image: "https://nonvegadda.com/tempDir/chicken-liver-1000X1000.webp"
    },

    // Mutton products
    {
      id: 107,
      name: "Fresh Mutton",
      category: "Mutton",
      quantity: "1 KG",
      price: 750,
      image: "https://andamangreengrocers.com/wp-content/uploads/2021/12/800180777_1-meat-shop-mutton-raw.jpg"
    },

    {
      id: 108,
      name: "Mutton Boneless",
      category: "Mutton",
      quantity: "1 KG",
      price: 850,
      image: "https://indofoody.com/wp-content/uploads/2020/10/indofoody_Goat_mutton_Boneless.jpg"
    },

    {
      id: 109,
      name: "Mutton Keema",
      category: "Mutton",
      quantity: "500 Grams",
      price: 400,
      image: "https://ik.imagekit.io/3u72arpq9/product-image/Mutton_Keema_LMMUT00003.jpg?tr=w-500,h-500"
    },

    {
      id: 110,
      name: "Mutton Chops",
      category: "Mutton",
      quantity: "500 Grams",
      price: 450,
      image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT_CEaI6_SCWkJwwhATDlCAxNLMWg82xwL201VZgdRSuYDseUYbjnSyclE&s=10"
    },

    {
      id: 111,
      name: "Mutton Ribs",
      category: "Mutton",
      quantity: "500 Grams",
      price: 480,
      image: "https://www.bbassets.com/media/uploads/p/l/40227619_2-fresho-mutton-lamb-ribs-chop-fresh-tender.jpg"
    },

    // Fish products
    {
      id: 112,
      name: "Fresh Rohu Fish",
      category: "Fish",
      quantity: "1 KG",
      price: 180,
      image: "https://capon.in/media/2022/04/fresh-rohu-fish-capon.jpg"
    },

    {
      id: 113,
      name: "Katla Fish",
      category: "Fish",
      quantity: "1 KG",
      price: 220,
      image: "https://www.chickenwala.co.in/adminpanel/image/catla_fresh_home%7Bdelivery_patna_chcikenwala.png"
    },

    {
      id: 114,
      name: "Fish Fillet",
      category: "Fish",
      quantity: "500 Grams",
      price: 280,
      image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQvN6zgLDulOYrT9xxulkm12AFS2GJZB5-YrfTzpxFgWg&s=10"
    },

    {
      id: 115,
      name: "Fresh Pomfret",
      category: "Fish",
      quantity: "500 Grams",
      price: 350,
      image: "https://thumbs.dreamstime.com/b/fresh-raw-butterfish-white-pomfret-fish-ice-seafood-market-close-up-view-386958364.jpg"
    },

    {
      id: 116,
      name: "Vanjaram Fish",
      category: "Fish",
      quantity: "500 Grams",
      price: 450,
      image: "https://www.bbassets.com/media/uploads/p/xl/40227713_2-fresho-seer-fish-large-steaks-fresh-flavourful.jpg"
    },

    // Seafood products
    {
      id: 117,
      name: "Fresh Prawns",
      category: "Seafood",
      quantity: "500 Grams",
      price: 350,
      image: "https://images.unsplash.com/photo-1565680018434-b513d5e5fd47?w=500"
    },

    {
      id: 118,
      name: "Tiger Prawns",
      category: "Seafood",
      quantity: "500 Grams",
      price: 450,
      image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcREpMUCxBUhptnQVHYD1a2WgV1EgIAg2ry85N-P0xv7MrCktHY5-qsRv1o&s=10"
    },

    {
      id: 119,
      name: "Fresh Crab",
      category: "Seafood",
      quantity: "500 Grams",
      price: 300,
      image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRCF67gcJq_5Ot9juJfawwORnISkY9OANPZV6lfOC_9bsHLxvQifsoouIM&s=10"
    },

    {
      id: 120,
      name: "Fresh Squid",
      category: "Seafood",
      quantity: "500 Grams",
      price: 320,
      image: "https://www.thespruceeats.com/thmb/WktfcPsWx0Inh0xm9oQdW4228IY=/1500x0/filters:no_upscale():max_bytes(150000):strip_icc()/calamari_1806999-2-e8a531d5915e49719d5b049fd6fa00a1.jpg"
    }

  ];

  // Filter products based on selected category
  // If All is selected, display every product
  // Otherwise, display only products matching the selected category
  const filteredFoods =
    activeCategory === "All"
      ? foods
      : foods.filter(
          (item) => item.category === activeCategory
        );

  // Create a function to add a selected product to cart
  const handleAddToCart = (item) => {

    // Dispatch addToCart action to Redux store
    // Pass the selected product as an argument
    dispatch(addToCart(item));

    // Display success notification after adding product
    toast.success(
      `${item.name} added to cart successfully!`
    );
  };

  // Return JSX content to display on webpage
  return (

    // Main container for NonVeg page
    <div className="raw-meat-container">

      {/* ToastContainer displays notification messages */}
      <ToastContainer
        position="top-right"
        autoClose={2000}
      />

      {/* Heading section */}
      <div className="raw-meat-heading">

        {/* Small heading */}
        <span>FRESHNESS DELIVERED</span>

        {/* Main heading */}
        <h1>Fresh Meat & Seafood</h1>

        {/* Description */}
        <p>
          Fresh quality non-veg products delivered
          to your doorstep.
        </p>

      </div>

      {/* Category Filters section */}
      <div className="meat-filter">

        {/* map() displays a button for each category */}
        {categories.map((category) => (

          // Create one button for each category
          <button

            // key uniquely identifies each button
            key={category}

            // If category is selected, add active CSS class
            // Otherwise, apply only filter-btn class
            className={
              activeCategory === category
                ? "filter-btn active"
                : "filter-btn"
            }

            // Update selected category when button is clicked
            onClick={() => setActiveCategory(category)}
          >

            {/* Display category name on button */}
            {category}

          </button>

        ))}

      </div>

      {/* Product Cards section */}
      <div className="raw-meat-grid">

        {/* map() displays all filtered products one by one */}
        {filteredFoods.map((item) => (

          // Create one card for each product
          // item.id uniquely identifies each product card
          <div className="raw-meat-card" key={item.id}>

            {/* Image container */}
            <div className="raw-meat-image">

              {/* Display product image */}
              <img
                src={item.image}
                alt={item.name}

                // onError runs if the image fails to load
                onError={(e) => {

                  // Prevent the same image error from repeating
                  e.currentTarget.onerror = null;

                  // Display a default placeholder image
                  e.currentTarget.src =
                    "https://placehold.co/500x350?text=Fresh+Meat";
                }}
              />

              {/* Display Fresh label on image */}
              <span className="fresh-tag">
                Fresh
              </span>

            </div>

            {/* Product details container */}
            <div className="raw-meat-details">

              {/* Display product category */}
              <span className="meat-category">
                {item.category}
              </span>

              {/* Display product name */}
              <h3>{item.name}</h3>

              {/* Display product quantity */}
              <p>{item.quantity}</p>

              {/* Price and Add button container */}
              <div className="raw-meat-footer">

                {/* Display product price */}
                <h3>₹{item.price}</h3>

                {/* Add product to cart button */}
                <button

                  // Call handleAddToCart function when clicked
                  // Pass the selected product as an argument
                  onClick={() => handleAddToCart(item)}
                >

                  {/* Button text */}
                  + Add

                </button>

              </div>

            </div>

          </div>

        ))}

      </div>

      {/* Check whether any products are available after filtering */}
      {filteredFoods.length === 0 && (

        // If no products are available, display this message
        <p>No products available.</p>

      )}

    </div>
  );
}

// Export NonVeg component to use it in App.jsx
export default NonVeg;
