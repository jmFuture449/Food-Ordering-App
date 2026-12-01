import React from "react";

const currency = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
});

export default function Cart({ items, onPlaceOrder, onRemoveItem }) {
  const total = items.reduce((sum, item) => sum + item.price, 0);

  return (
    <aside className="cart-panel" aria-labelledby="cart-title">
      <div className="cart-heading">
        <div>
          <p className="eyebrow">The good stuff</p>
          <h2 id="cart-title">Your cart</h2>
        </div>
        <span className="cart-count">{items.length}</span>
      </div>
      {items.length === 0 ? (
        <p className="empty-cart">Your cart is waiting for something tasty.</p>
      ) : (
        <ul className="cart-items">
          {items.map((item) => (
            <li className="cart-item" key={item.cartItemId}>
              {item.image ? (
                <img
                  className="cart-item-image"
                  src={item.image}
                  alt=""
                  width="48"
                  height="32"
                />
              ) : (
                <span className="cart-item-emoji" aria-hidden="true">
                  {item.emoji}
                </span>
              )}
              <div className="cart-item-info">
                <span>{item.name}</span>
                <strong>{currency.format(item.price)}</strong>
              </div>
              <button
                className="remove-button"
                onClick={() => onRemoveItem(item.cartItemId)}
                type="button"
                aria-label={`Remove ${item.name} from cart`}
              >
                Remove
              </button>
            </li>
          ))}
        </ul>
      )}
      <div className="cart-total">
        <span>Total</span>
        <strong>{currency.format(total)}</strong>
      </div>
      <button
        className="button button-primary checkout-button"
        disabled={items.length === 0}
        onClick={onPlaceOrder}
        type="button"
      >
        Place order
      </button>
      <p className="cart-disclaimer">Sample checkout — no payment required.</p>
    </aside>
  );
}
