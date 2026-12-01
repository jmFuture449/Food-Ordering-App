import React from "react";

const currency = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
});

export default function FoodItem({ item, onAddToCart }) {
  return (
    <article className="food-card">
      <div className="food-art">
        {item.image ? (
          <img src={item.image} alt="" width="240" height="160" />
        ) : (
          <span aria-hidden="true">{item.emoji}</span>
        )}
      </div>
      <div className="food-card-content">
        <p className="food-category">{item.category}</p>
        <h2>{item.name}</h2>
        <p className="food-description">{item.description}</p>
        <div className="food-card-footer">
          <strong>{currency.format(item.price)}</strong>
          <button
            className="button button-small"
            onClick={() => onAddToCart(item)}
            type="button"
            aria-label={`Add ${item.name} to cart`}
          >
            + Add
          </button>
        </div>
      </div>
    </article>
  );
}
