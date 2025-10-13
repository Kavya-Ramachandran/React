import React, { useContext, useEffect, useReducer, useId } from "react";
import { CartContext } from "../context/CartContext";
import { placeOrderService } from "../services/placeorderService";
import { decreaseQuantityService, increaseQuantityService, removeFromCartService } from "../services/cartService";
import { useNavigate } from "react-router-dom";
import '../assets/styles/placeorder.css';

const reducer = (state, action) => {
    switch (action.type) {
        case "SET_ADDRESSES":
            return { ...state, addresses: action.payload };
        case "ADD_ADDRESS":
            return { ...state,
                addresses: state.addresses.map(addr => ({ ...addr, active: false }))
                    .concat({ ...action.payload, active: true }),
                showNewAddressForm: false,
                formData: { address: "", city: "", state: "", postalCode: "" }
            };
        case "SELECT_ADDRESS":
            return {
                ...state,
                addresses: state.addresses.map(addr => ({
                    ...addr,
                    active: addr.id === action.payload
                }))
            };
        case "TOGGLE_FORM":
            return { ...state, showNewAddressForm: !state.showNewAddressForm };
        case "SETFORMDATA":
            return { ...state, formData: { ...state.formData, ...action.payload } };
        default:
            return state;
    }
};

const initialState = {
    addresses: [],
    formData: { address: "", city: "", state: "", postalCode: "" },
    showNewAddressForm: false
};

const PlaceOrderPage = () => {
    const { cartItems, setCartItems, getTotal } = useContext(CartContext);
    const [state, dispatch] = useReducer(reducer, initialState);
    const navigate = useNavigate();
    const id = useId(); 
    useEffect(() => {
        placeOrderService().then((response) => {
            dispatch({
                type: "SET_ADDRESSES",
                payload: [{ ...response, id: Date.now(), active: false }]
            });
        });
    }, []);

    const handleChange = (e) => {
        dispatch({ type: "SETFORMDATA", payload: { [e.target.name]: e.target.value } });
    };

    const handleSaveAddress = () => {
        console.log(id,"userid");
        
        const newAddress = {id:`${ id}${Date.now()}`, ...state.formData };
        dispatch({ type: "ADD_ADDRESS", payload: newAddress });
    };

    const handleSelectAddress = (id) => {
        dispatch({ type: "SELECT_ADDRESS", payload: id });
    };

    const handleIncrease = id => increaseQuantityService(id, setCartItems);
    const handleDecrease = id => decreaseQuantityService(id, setCartItems);
    const handleRemove = id => removeFromCartService(id, setCartItems);

    const handlePlaceOrder = () => {
        if (!cartItems.length) {
            alert("Cart is empty!");
            return;
        }
        if (window.confirm("Are you sure you want to place the order?")) {
            alert("Your order is placed!");
            setCartItems([]);
            navigate("/");
        }
    };

    return (
        <div className="placeorder-container">
            <h2>Place Order</h2>

            <h3>Order Summary</h3>
            <div className="cart-summary">
                {cartItems.length === 0 ? <p>Your cart is empty.</p> :
                    <>
                        {cartItems.map(item => (
                            <div key={item.id} className="cart-sum">
                                <img className="order-image" src={item.thumbnail} alt={item.title} />
                                <div>
                                    <h4>{item.title}</h4>
                                    <p>Price: ${item.price.toFixed(2)}</p>
                                    <div className="order-buttons">
                                        <button onClick={() => handleIncrease(item.id)}>+</button>
                                        <button>{item.quantity}</button>
                                        <button onClick={() => handleDecrease(item.id)}>-</button>
                                        <button onClick={() => handleRemove(item.id)}>Delete</button>
                                    </div>
                                </div>
                            </div>
                        ))}
                        <h4>Total: ${getTotal().toFixed(2)}</h4>
                    </>
                }
            </div>

            <h3>Shipping Address</h3>
            {state.addresses.map(addr => (
                <div
                    key={addr.id}
                    className={`address-card ${addr.active ? 'active' : ''}`}
                    onClick={() => handleSelectAddress(addr.id)}
                >
                    <p>{addr.address}, {addr.city}, {addr.state} - {addr.postalCode}</p>
                </div>
            ))}

            {!state.showNewAddressForm ? (
                <button className="add-address-btn" onClick={() => dispatch({ type: "TOGGLE_FORM" })}>
                    Add Address
                </button>
            ) : (
                <div className="new-address-form">
                    <label>Address: </label>
                    <input 
                    type="text"
                     name="address"
                      placeholder="Address"
                       value={state.formData.address} 
                       onChange={handleChange} 
                       />
                    <label>City: </label>
                    <input
                     type="text" 
                     name="city"
                      placeholder="City" 
                      value={state.formData.city}
                       onChange={handleChange} 
                       />
                    <label>State: </label>
                    <input
                     type="text"
                      name="state"
                       placeholder="State" 
                       value={state.formData.state}
                        onChange={handleChange} />
                    <label>PostalCode: </label>
                    <input 
                    type="text" 
                    name="postalCode"
                     placeholder="Postal Code"
                      value={state.formData.postalCode} 
                      onChange={handleChange} />
                    <button onClick={handleSaveAddress}>Save Address</button>
                </div>
            )}

            <button className="placeorder-btn" onClick={handlePlaceOrder}>Place Order</button>
        </div>
    );
};

export default PlaceOrderPage;
    