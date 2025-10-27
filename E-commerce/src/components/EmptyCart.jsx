import React from "react";
import emptycart from "../assets/emptycart.png";

function EmptyCart() {
  return (
    <div className="empty-cart">
      <img
        src={emptycart}
        alt="Your Cart is empty"
        style={{ transform: "translate(190%,50%)" }}
      />
    </div>
  );
}

export default EmptyCart;
