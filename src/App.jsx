import React, { useState } from "react";
import Cart from "./Cart.jsx";
import Contact from "./Contact.jsx";
import Menu from "./Menu.jsx";

const navigation = [
  { id: "home", label: "Home" },
  { id: "menu", label: "Menu" },
  { id: "contact", label: "Contact" },
];

export default function App() {
  const [screen, setScreen] = useState("home");
  const [cart, setCart] = useState([]);
  const [nextCartItemId, setNextCartItemId] = useState(1);

  function addToCart(item) {
    setCart((items) => [...items, { ...item, cartItemId: nextCartItemId }]);
    setNextCartItemId((id) => id + 1);
  }

  function removeFromCart(cartItemId) {
    setCart((items) => items.filter((item) => item.cartItemId !== cartItemId));
  }

  function placeOrder() {
    setCart([]);
    setScreen("order");
  }

  return (
    <div className="app-shell">
      <header className="site-header">
        <a
          className="brand"
          href="#home"
          onClick={() => setScreen("home")}
          aria-label="Foodies home"
        >
          <span className="brand-mark" aria-hidden="true">
            F
          </span>
          Foodies
        </a>
        <nav className="main-nav" aria-label="Main navigation">
          {navigation.map(({ id, label }) => (
            <button
              className={`nav-link${screen === id ? " is-active" : ""}`}
              key={id}
              onClick={() => setScreen(id)}
              type="button"
            >
              {label}
            </button>
          ))}
        </nav>
        <button
          className="header-cart"
          onClick={() => setScreen("menu")}
          type="button"
          aria-label={`View menu and cart, ${cart.length} items in cart`}
        >
          Your cart <span className="cart-count">{cart.length}</span>
        </button>
      </header>

      <main>
        {screen === "home" && (
          <section className="hero page-width" aria-labelledby="hero-title">
            <div className="hero-copy">
              <p className="eyebrow">Good food, good mood</p>
              <h1 id="hero-title">
                Your next favorite
                <br />
                meal is <span>here.</span>
              </h1>
              <p className="hero-description">
                Freshly made comfort food, ready when you are. Find something
                delicious and make today a little tastier.
              </p>
              <button
                className="button button-primary"
                onClick={() => setScreen("menu")}
                type="button"
              >
                Start ordering <span aria-hidden="true">→</span>
              </button>
              <p className="hero-note">Made with care. Enjoyed together.</p>
            </div>
            <div className="hero-art" aria-hidden="true">
              <span className="hero-sparkle sparkle-one">✳</span>
              <span className="hero-sparkle sparkle-two">✦</span>
              <div className="hero-plate">
                <span>🍔</span>
              </div>
              <span className="hero-sticker">FRESH<br />&amp; TASTY</span>
            </div>
          </section>
        )}

        {screen === "menu" && (
          <section className="page-width content-page">
            <div className="section-heading">
              <p className="eyebrow">Made for your cravings</p>
              <h1>Our menu</h1>
              <p>Good ingredients, feel-good flavors, all in one place.</p>
            </div>
            <div className="menu-layout">
              <Menu onAddToCart={addToCart} />
              <Cart
                items={cart}
                onPlaceOrder={placeOrder}
                onRemoveItem={removeFromCart}
              />
            </div>
          </section>
        )}

        {screen === "contact" && (
          <section className="page-width content-page contact-page">
            <div className="section-heading">
              <p className="eyebrow">We'd love to hear from you</p>
              <h1>Say hello</h1>
              <p>Questions, kind words, or feedback? Send us a note.</p>
            </div>
            <Contact />
          </section>
        )}

        {screen === "order" && (
          <section className="confirmation page-width" aria-live="polite">
            <span className="confirmation-icon" aria-hidden="true">
              ✓
            </span>
            <p className="eyebrow">Order received</p>
            <h1>That's a tasty choice!</h1>
            <p>
              Your sample order has been placed. Thanks for choosing Foodies.
            </p>
            <button
              className="button button-primary"
              onClick={() => setScreen("menu")}
              type="button"
            >
              Back to the menu
            </button>
          </section>
        )}
      </main>

      <footer className="site-footer">
        <span>Foodies</span>
        <span>Good food, good mood.</span>
      </footer>
    </div>
  );
}
