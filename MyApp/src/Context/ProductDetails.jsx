import React, { useContext, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { CartContext } from "./cart";
import './productdetail.css'


const ProductDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate(); 
  const { addToCart, products, cartItems } = useContext(CartContext);
  const [added, setAdded] = useState(false);

  const product = products?.find(p => p.id === parseInt(id));
  const isPresent = cartItems?.some(p => p.id === product?.id);

  if (!product) return <p>Product not found!</p>;

  const handleAddToCart = () => {
    addToCart(product);
    setAdded(true);
  };

  const handleButtonClick = () => {
    if (added || isPresent) {
      navigate("/cart"); 
    } else {
      handleAddToCart();
    }
  };

  const handleBuyNow=(i)=>{
        const isConfirmed = window.confirm(`Are you sure you want to place the order for the ${i.title} and the price is${i.price} `);
        if (isConfirmed) {
            alert(`Your order is placed!`);
        }
    }
    
  return (
    <div className="product-details">
      <h1>{product.title}</h1>
      <img src={product.images[0]} alt={product.title} className="product-image" />
      <p><strong>Price:</strong> ${product.price}</p>
      <p><strong>Discount:</strong> {product.discountPercentage}%</p>
      <p><strong>Rating:</strong> {product.rating}</p>
      <p><strong>Stock:</strong> {product.stock}</p>
      <p><strong>Description:</strong> {product.description}</p>
      <p><strong>Category:</strong> {product.category}</p>

      <h3>Tags:</h3>
      <ul className="product-tags">
        {product.tags.map(tag => <li key={tag}>{tag}</li>)}
      </ul>

      <h3>Reviews:</h3>
      {product.reviews.map((review, index) => (
        <div key={index} className="review-card">
          <p><strong>{review.reviewerName}</strong> ({review.reviewerEmail})</p>
          <p>Rating: {review.rating}</p>
          <p>{review.comment}</p>
          <p><small>{new Date(review.date).toLocaleDateString()}</small></p>
        </div>
      ))}
<div className="two-btn">
      <button
        className={`add-to-cart-btn ${added || isPresent ? 'added' : ''}`}
        onClick={handleButtonClick}
      >
        {added || isPresent ? "Product Added" : "Add to Cart"}
      </button>
      <button className="buynow" onClick={()=>handleBuyNow(product)}>Buy Now</button>
</div>
    </div>
  );
};

export default ProductDetails;
