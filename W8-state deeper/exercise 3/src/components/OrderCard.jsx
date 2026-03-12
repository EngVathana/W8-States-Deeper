import React from "react";

export default function OrderCard({ product, price, quantity, onincrease, ondecrease }) {
  const formatPrice = (price) => "$ " + price.toFixed(2);
  const isMinusDisabled = quantity === 0;

  return (
    <div className="order">
      <div>
        <h4>{product}</h4>
        <small>{formatPrice(price)}</small>
      </div>

      <div className="order-quantity">
        <div className="order-button"
          onClick={ondecrease}
          style={isMinusDisabled ? { 
            backgroundColor: '#bfbfbf', 
            cursor: 'not-allowed',
            pointerEvents: 'none' 
          } : {}}>-</div>
        <h4>{quantity}</h4>
        <div className="order-button" onClick={onincrease}>+</div>
      </div>
    </div>
  );
}
