import React from "react";
import FoodItem from "./FoodItem.jsx";
import berryCheesecakeImage from "./assets/menu/berry-cheesecake.svg";
import classicBurgerImage from "./assets/menu/classic-burger.svg";
import crispyTacosImage from "./assets/menu/crispy-tacos.svg";
import falafelPitaImage from "./assets/menu/falafel-pita.svg";
import gardenBowlImage from "./assets/menu/garden-bowl.svg";
import lemonHerbChickenImage from "./assets/menu/lemon-herb-chicken.svg";
import mangoSmoothieImage from "./assets/menu/mango-smoothie.svg";
import margheritaPizzaImage from "./assets/menu/margherita-pizza.svg";
import misoGlazedSalmonImage from "./assets/menu/miso-glazed-salmon.svg";
import roastedTomatoSoupImage from "./assets/menu/roasted-tomato-soup.svg";
import spicyRamenImage from "./assets/menu/spicy-ramen.svg";
import wildMushroomRisottoImage from "./assets/menu/wild-mushroom-risotto.svg";

const menuItems = [
  {
    id: "classic-burger",
    name: "Classic cheeseburger",
    description: "Grilled beef, cheddar, lettuce, tomato, and house sauce.",
    price: 12.5,
    emoji: "🍔",
    image: classicBurgerImage,
    category: "House favorite",
  },
  {
    id: "garden-bowl",
    name: "Garden glow bowl",
    description: "Avocado, greens, roasted chickpeas, and lemon dressing.",
    price: 10.25,
    emoji: "🥗",
    image: gardenBowlImage,
    category: "Fresh & bright",
  },
  {
    id: "margherita-pizza",
    name: "Margherita pizza",
    description: "Stone-baked crust, tomato, fresh mozzarella, and basil.",
    price: 14,
    emoji: "🍕",
    image: margheritaPizzaImage,
    category: "Oven baked",
  },
  {
    id: "crispy-tacos",
    name: "Crispy veggie tacos",
    description: "Three crunchy tacos with spiced beans and lime slaw.",
    price: 9.75,
    emoji: "🌮",
    image: crispyTacosImage,
    category: "Plant-powered",
  },
  {
    id: "wild-mushroom-risotto",
    name: "Wild mushroom risotto",
    description: "Creamy arborio rice with roasted mushrooms and parmesan.",
    price: 15.5,
    emoji: "🍄",
    image: wildMushroomRisottoImage,
    category: "Comfort food",
  },
  {
    id: "miso-glazed-salmon",
    name: "Miso-glazed salmon",
    description: "Oven-roasted salmon with sesame rice and crisp greens.",
    price: 18.25,
    emoji: "🐟",
    image: misoGlazedSalmonImage,
    category: "From the sea",
  },
  {
    id: "spicy-ramen",
    name: "Spicy miso ramen",
    description: "Rich miso broth, springy noodles, corn, and scallions.",
    price: 13.75,
    emoji: "🍜",
    image: spicyRamenImage,
    category: "Noodle house",
  },
  {
    id: "lemon-herb-chicken",
    name: "Lemon herb chicken",
    description: "Juicy grilled chicken with herbed potatoes and lemon.",
    price: 16.5,
    emoji: "🍗",
    image: lemonHerbChickenImage,
    category: "Grill favorites",
  },
  {
    id: "roasted-tomato-soup",
    name: "Roasted tomato soup",
    description: "Slow-roasted tomatoes blended with basil and cream.",
    price: 7.5,
    emoji: "🍲",
    image: roastedTomatoSoupImage,
    category: "Warm & cozy",
  },
  {
    id: "falafel-pita",
    name: "Falafel pita pocket",
    description: "Crispy herb falafel, cucumber, and tahini in warm pita.",
    price: 11.25,
    emoji: "🥙",
    image: falafelPitaImage,
    category: "Street eats",
  },
  {
    id: "berry-cheesecake",
    name: "Berry swirl cheesecake",
    description: "Vanilla cheesecake topped with a bright mixed-berry swirl.",
    price: 6.75,
    emoji: "🍰",
    image: berryCheesecakeImage,
    category: "Something sweet",
  },
  {
    id: "mango-smoothie",
    name: "Mango sunrise smoothie",
    description: "Blended mango, banana, and yogurt with a splash of lime.",
    price: 5.5,
    emoji: "🥭",
    image: mangoSmoothieImage,
    category: "Cool refreshments",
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
