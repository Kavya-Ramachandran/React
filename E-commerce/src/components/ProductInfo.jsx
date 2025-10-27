import React from "react";

function ProductInfo({ product, config }) {
  return (
    <div className="product-info">
      <h1>{product.title}</h1>
      <img src={product.images[0]} alt={product.title} />

      {config.map(detail => (
        <p key={detail.key}>
          <strong>{detail.label}:</strong>{" "}
          {detail.format ? detail.format(product[detail.key]) : product[detail.key]}
        </p>
      ))}
    </div>
  );
}

export default ProductInfo;
