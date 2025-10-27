import React, { useContext } from "react";
import { useParams } from "react-router-dom";
import { CartContext } from "../context/CartContext";
import { PRODUCT_DETAILS_CONFIG } from "../constants/productConfig";
import ProductInfo from "../components/ProductInfo";
import ProductActions from "../components/ProductActions";
import '../assets/styles/productdetail.css';

export default function ProductDetailsPage() {
  const { id } = useParams();
  const { products, cartItems, setCartItems } = useContext(CartContext);

  const product = products?.find(p => p.id === parseInt(id));
  if (!product) return <p>Product not found!</p>;

  return (
    <div className="product-details">
      <ProductInfo product={product} config={PRODUCT_DETAILS_CONFIG} />
      <ProductActions product={product} cartItems={cartItems} setCartItems={setCartItems} />
    </div>
  );
}
