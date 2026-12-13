import React, { useState } from "react";
import "./NonVeg.css";
import { useDispatch } from "react-redux";
import { addToCart } from "./CartSlice";

import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

function NonVeg() {
  const dispatch = useDispatch();

  const [activeCategory, setActiveCategory] = useState("All");

  const categories = ["All", "Chicken", "Mutton", "Fish", "Seafood"];

  const foods = [
    // Chicken
    { id: 101, name: "Fresh Chicken", category: "Chicken", quantity: "1 KG", price: 220, image: "https://images.unsplash.com/photo-1587593810167-a84920ea0781?w=500" },
    { id: 102, name: "Chicken Boneless", category: "Chicken", quantity: "500 Grams", price: 280, image: "https://images.unsplash.com/photo-1604503468506-a8da13d82791?w=500" },
    { id: 103, name: "Chicken Breast", category: "Chicken", quantity: "500 Grams", price: 250, image: "https://cdn.licious.in/catalog/OMS-ProductMerchantdising/469c9ea4-4c1a-fe2a-0f2b-7dba03860c67/original/1716980533039.png" },
    { id: 104, name: "Chicken Drumsticks", category: "Chicken", quantity: "500 Grams", price: 260, image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSrvHqu9NzyoNoeyCEQX6I1_8hXPJtVIvtwYKx_l_UI25M-55LFmHT_qdk&s=10" },
    { id: 105, name: "Chicken Wings", category: "Chicken", quantity: "500 Grams", price: 200, image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRkumjeshbtci7ZCrLcuWdQKgVkeIHt3Kans5Jtpq_tXA&s" },
    { id: 106, name: "Chicken Liver", category: "Chicken", quantity: "250 Grams", price: 100, image: "https://nonvegadda.com/tempDir/chicken-liver-1000X1000.webp" },

    // Mutton
    { id: 107, name: "Fresh Mutton", category: "Mutton", quantity: "1 KG", price: 750, image: "https://andamangreengrocers.com/wp-content/uploads/2021/12/800180777_1-meat-shop-mutton-raw.jpg" },
    { id: 108, name: "Mutton Boneless", category: "Mutton", quantity: "1 KG", price: 850, image: "https://indofoody.com/wp-content/uploads/2020/10/indofoody_Goat_mutton_Boneless.jpg" },
    { id: 109, name: "Mutton Keema", category: "Mutton", quantity: "500 Grams", price: 400, image: "https://ik.imagekit.io/3u72arpq9/product-image/Mutton_Keema_LMMUT00003.jpg?tr=w-500,h-500" },
    { id: 110, name: "Mutton Chops", category: "Mutton", quantity: "500 Grams", price: 450, image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT_CEaI6_SCWkJwwhATDlCAxNLMWg82xwL201VZgdRSuYDseUYbjnSyclE&s=10" },
    { id: 111, name: "Mutton Ribs", category: "Mutton", quantity: "500 Grams", price: 480, image: "https://www.bbassets.com/media/uploads/p/l/40227619_2-fresho-mutton-lamb-ribs-chop-fresh-tender.jpg" },

    // Fish
    { id: 112, name: "Fresh Rohu Fish", category: "Fish", quantity: "1 KG", price: 180, image: "https://capon.in/media/2022/04/fresh-rohu-fish-capon.jpg" },
    { id: 113, name: "Katla Fish", category: "Fish", quantity: "1 KG", price: 220, image: "https://www.chickenwala.co.in/adminpanel/image/catla_fresh_home%7Bdelivery_patna_chcikenwala.png" },
    { id: 114, name: "Fish Fillet", category: "Fish", quantity: "500 Grams", price: 280, image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQvN6zgLDulOYrT9xxulkm12AFS2GJZB5-YrfTzpxFgWg&s=10" },
    { id: 115, name: "Fresh Pomfret", category: "Fish", quantity: "500 Grams", price: 350, image: "https://thumbs.dreamstime.com/b/fresh-raw-butterfish-white-pomfret-fish-ice-seafood-market-close-up-view-386958364.jpg" },
    { id: 116, name: "Vanjaram Fish", category: "Fish", quantity: "500 Grams", price: 450, image: "https://www.bbassets.com/media/uploads/p/xl/40227713_2-fresho-seer-fish-large-steaks-fresh-flavourful.jpg" },

    // Seafood
    { id: 117, name: "Fresh Prawns", category: "Seafood", quantity: "500 Grams", price: 350, image: "https://images.unsplash.com/photo-1565680018434-b513d5e5fd47?w=500" },
    { id: 118, name: "Tiger Prawns", category: "Seafood", quantity: "500 Grams", price: 450, image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcREpMUCxBUhptnQVHYD1a2WgV1EgIAg2ry85N-P0xv7MrCktHY5-qsRv1o&s=10" },
    { id: 119, name: "Fresh Crab", category: "Seafood", quantity: "500 Grams", price: 300, image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRCF67gcJq_5Ot9juJfawwORnISkY9OANPZV6lfOC_9bsHLxvQifsoouIM&s=10" },
    { id: 120, name: "Fresh Squid", category: "Seafood", quantity: "500 Grams", price: 320, image: "https://www.thespruceeats.com/thmb/WktfcPsWx0Inh0xm9oQdW4228IY=/1500x0/filters:no_upscale():max_bytes(150000):strip_icc()/calamari_1806999-2-e8a531d5915e49719d5b049fd6fa00a1.jpg" }
  ];

  const filteredFoods =
    activeCategory === "All"
      ? foods
      : foods.filter(
          (item) => item.category === activeCategory
        );

  const handleAddToCart = (item) => {
    dispatch(addToCart(item));

    toast.success(
      `${item.name} added to cart successfully!`
    );
  };

  return (
    <div className="raw-meat-container">

      <ToastContainer
        position="top-right"
        autoClose={2000}
      />

      {/* Heading */}
      <div className="raw-meat-heading">
        <span>FRESHNESS DELIVERED</span>
        <h1>Fresh Meat & Seafood</h1>
        <p>
          Fresh quality non-veg products delivered
          to your doorstep.
        </p>
      </div>

      {/* Category Filters */}
      <div className="meat-filter">
        {categories.map((category) => (
          <button
            key={category}
            className={
              activeCategory === category
                ? "filter-btn active"
                : "filter-btn"
            }
            onClick={() => setActiveCategory(category)}
          >
            {category}
          </button>
        ))}
      </div>

      {/* Product Cards */}
      <div className="raw-meat-grid">

        {filteredFoods.map((item) => (

          <div className="raw-meat-card" key={item.id}>

            <div className="raw-meat-image">

              <img
                src={item.image}
                alt={item.name}
                onError={(e) => {
                  e.currentTarget.onerror = null;
                  e.currentTarget.src =
                    "https://placehold.co/500x350?text=Fresh+Meat";
                }}
              />

              <span className="fresh-tag">
                Fresh
              </span>

            </div>

            <div className="raw-meat-details">

              <span className="meat-category">
                {item.category}
              </span>

              <h3>{item.name}</h3>

              <p>{item.quantity}</p>

              <div className="raw-meat-footer">

                <h3>₹{item.price}</h3>

                <button
                  onClick={() => handleAddToCart(item)}
                >
                  + Add
                </button>

              </div>

            </div>

          </div>

        ))}

      </div>

      {filteredFoods.length === 0 && (
        <p>No products available.</p>
      )}

    </div>
  );
}

export default NonVeg;