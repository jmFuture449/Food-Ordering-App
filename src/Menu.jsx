import React from "react";
import FoodItem from "./FoodItem.jsx";

const menuItems = [
  {
    id: "classic-burger",
    name: "Classic cheeseburger",
    description: "Grilled beef, cheddar, lettuce, tomato, and house sauce.",
    price: 12.5,
    emoji: "🍔",
    category: "House favorite",
  },
  {
    id: "garden-bowl",
    name: "Garden glow bowl",
    description: "Avocado, greens, roasted chickpeas, and lemon dressing.",
    price: 10.25,
    emoji: "🥗",
    category: "Fresh & bright",
  },
  {
    id: "margherita-pizza",
    name: "Margherita pizza",
    description: "Stone-baked crust, tomato, fresh mozzarella, and basil.",
    price: 14,
    emoji: "🍕",
    category: "Oven baked",
  },
  {
    id: "crispy-tacos",
    name: "Crispy veggie tacos",
    description: "Three crunchy tacos with spiced beans and lime slaw.",
    price: 9.75,
    emoji: "🌮",
    category: "Plant-powered",
  },
];

export default function Menu({ onAddToCart }) {
  return (
    <div className="menu-grid" aria-label="Food menu">
      {menuItems.map((item) => (
        <FoodItem item={item} key={item.id} onAddToCart={onAddToCart} />
      ))}
    </div>
  );
}
