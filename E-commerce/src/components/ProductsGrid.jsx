import React from "react";
import { Link } from "react-router-dom";

function ProductGrid({ products }) {
  return (
    <div className="products-grid">
      {products.map((p) => (
        <div key={p.id} className="products-card">
          <Link to={`/product/${p.id}`}>
            <img src={p.thumbnail} alt={p.title} />
          </Link>
          <h3>{p.title}</h3>
          <p>${p.price.toFixed(2)}</p>
        </div>
      ))}
    </div>
  );
}

export default ProductGrid;
 