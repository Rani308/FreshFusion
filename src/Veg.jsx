
import React from "react";

// Import CSS file for vegetable page styling.
import "./Veg.css";

// Import useDispatch to send actions to Redux.
import { useDispatch } from "react-redux";

// Import addToCart action from CartSlice.
import { addToCart } from "./CartSlice";

// Import Toastify CSS for notification styling.
import 'react-toastify/dist/ReactToastify.css';

// Import toast to show messages and ToastContainer to display them.
import { toast, ToastContainer } from "react-toastify";

// Create Veg component.
function Veg() {

  // Create an array containing vegetable details.
  const vegetables = [
    { id: 1, name: "Tomato", price: 30, image: "https://images.unsplash.com/photo-1546094096-0df4bcaaa337?w=500" },
    { id: 2, name: "Potato", price: 35, image: "https://images.unsplash.com/photo-1518977676601-b53f82aba655?w=500" },
    { id: 3, name: "Onion", price: 40, image: "https://images.unsplash.com/photo-1508747703725-719777637510?w=500" },
    { id: 4, name: "Carrot", price: 50, image: "https://images.unsplash.com/photo-1445282768818-728615cc910a?w=500" },
    { id: 5, name: "Broccoli", price: 80, image: "https://images.unsplash.com/photo-1459411621453-7b03977f4bfc?w=500" },
    { id: 6, name: "Cabbage", price: 35, image: "https://images.unsplash.com/photo-1594282486552-05b4d80fbb9f?w=500" },
    { id: 7, name: "Cauliflower", price: 45, image: "https://images.unsplash.com/photo-1568584711075-3d021a7c3ca3?w=500" },
    { id: 8, name: "Capsicum", price: 60, image: "https://images.unsplash.com/photo-1563565375-f3fdfdbefa83?w=500" },
    { id: 9, name: "Green Chilli", price: 20, image: "https://images.unsplash.com/photo-1588252303782-cb80119abd6d?w=500" },
    { id: 10, name: "Cucumber", price: 30, image: "https://images.unsplash.com/photo-1604977042946-1eecc30f269e?w=500" },
    { id: 11, name: "Brinjal", price: 40, image: "https://i1.zopping.com/zopsmart-media/31720/images/originals/20260728/f28cc4b4-ec9d-4321-90eb-02c0e3089591-ChatGPTImageJul282026120152PM.webp" },
    { id: 12, name: "Spinach", price: 25, image: "https://images.unsplash.com/photo-1576045057995-568f588f82fb?w=500" },
    { id: 13, name: "Beetroot", price: 35, image: "https://chennaiherbs.com/cdn/shop/files/beetroot.jpg?v=1787118775" },
    { id: 14, name: "Radish", price: 30, image: "https://rukminim3.flixcart.com/image/480/480/kfa0b680/plant-seed/h/b/w/60-afc-143-seeds-zone-long-white-radish-seeds-vibex-original-imafvs5gwr33d46v.jpeg?q=90" },
    { id: 15, name: "Ladies Finger", price: 45, image: "https://images.unsplash.com/photo-1425543103986-22abb7d7e8d2?w=500" },
    { id: 16, name: "Pumpkin", price: 40, image: "https://images.unsplash.com/photo-1570586437263-ab629fccc818?w=500" },
    { id: 17, name: "Green Peas", price: 55, image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQqfT59lzzm7mQH4ZSvhG8eEEI8W6J00a2bNtPhRDfSveBsyN5s13FxW-c&s=10" },
    { id: 18, name: "Garlic", price: 70, image: "https://images.unsplash.com/photo-1540148426945-6cf22a6b2383?w=500" },
    { id: 19, name: "Ginger", price: 40, image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRMY7ASb-WbG8jxHL2QNN2jYF9-4nK9-xUYk_j1UiAs1KYu1a31aEGh7nyO&s=10" },
    { id: 20, name: "Sweet Corn", price: 50, image: "https://images.unsplash.com/photo-1551754655-cd27e38d2076?w=500" }
  ];

  // useDispatch allows us to send Redux actions.
  let dispatch = useDispatch();

  // Return the vegetable page UI.
  return (
    <div className="veg-container">

      {/* Display success notifications here. */}
      <ToastContainer position="top left" autoClose={5000} />

      {/* Container for all vegetable cards. */}
      <div className="veg-grid">

        {/* map() displays each vegetable from the array. */}
        {vegetables.map((item) => (

          // Create one card for each vegetable.
          <div className="veg-card" key={item.id}>

            {/* Display vegetable image and Fresh label. */}
            <div className="veg-image">
              <img src={item.image} alt={item.name} />
              <span className="fresh-badge">Fresh</span>
            </div>

            {/* Display vegetable details. */}
            <div className="veg-details">

              {/* Display vegetable name. */}
              <h3>{item.name}</h3>

              {/* Display quantity if it exists in the object. */}
              <p>{item.quantity}</p>

              {/* Display price and Add to Cart button. */}
              <div className="veg-footer">

                {/* Display vegetable price. */}
                <h3>₹{item.price}</h3>

                {/* When clicked, add the vegetable to Redux cart. */}
                <button onClick={() => {

                  // Send addToCart action with the selected vegetable.
                  dispatch(addToCart(item));

                  // Display success notification.
                  toast.success(`Product ${item.name} added to cart successfully!`);

                }}>
                  Add to Cart
                </button>

              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// Export Veg component so other files can use it.
export default Veg;
