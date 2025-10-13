import React, { useContext, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { CartContext } from "../context/CartContext";
import { addToCartService } from "../services/cartService";
import '../assets/styles/productdetail.css';
import { STORAGE_KEYS } from "../constants/api";

const ProductDetails = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const { products, cartItems, setCartItems } = useContext(CartContext);
    const [added, setAdded] = useState(false);

    const product = products?.find(p => p.id === parseInt(id));
    const isPresent = cartItems?.some(p => p.id === product?.id);

    if (!product) return <p>Product not found!</p>;

    const userId=sessionStorage.getItem(STORAGE_KEYS.USER_ID);
   
    const handleAddToCart = () => {
         if(!userId){
        navigate('/login');
        return;
    }
        addToCartService( product, setCartItems);
        setAdded(true);
    };

    const handleButtonClick = () => {
        if (added || isPresent) navigate("/cart");
        else handleAddToCart();
    };

    const handleBuyNow = () => {
         if(!userId){
        navigate('/login');
        return;
    }
    if(!isPresent){
        addToCartService(product,setCartItems);
    }
        
    navigate('/placeorder', { state: { product } });
        };
    

    return (
        <div className="product-details">
            <h1>{product.title}</h1>
            <img src={product.images[0]} alt={product.title} />
            <p><strong>Price:</strong> ${product.price}</p>
            <p><strong>Discount:</strong> {product.discountPercentage}%</p>
            <p><strong>Rating:</strong> {product.rating}</p>
            <p><strong>Stock:</strong> {product.stock}</p>
            <p><strong>Description:</strong> {product.description}</p>
            <p><strong>Category:</strong> {product.category}</p>

            <div className="two-btn">
                <button className={`add-to-cart-btn ${added || isPresent ? 'added' : ''}`} onClick={handleButtonClick}>
                    {added || isPresent ? "Product Added" : "Add to Cart"}
                </button>
                <button className="buynow" onClick={handleBuyNow}>Buy Now</button>
            </div>
        </div>
    );
};

export default ProductDetails;