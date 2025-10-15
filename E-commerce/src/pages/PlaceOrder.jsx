import React, { useContext, useEffect, useReducer, useId } from "react";
import { useNavigate } from "react-router-dom";
import { CartContext } from "../context/CartContext";
import { placeOrderService } from "../services/placeorderService";
import {
  increaseQuantityService,
  decreaseQuantityService,
  removeFromCartService,
} from "../services/cartService";

import OrderSummary from "../components/OrderSummary";
import AddressCard from "../components/AddressCard";
import NewAddressForm from "../components/NewAddressForm";

import "../assets/styles/placeorder.css";

const reducer = (state, action) => {
  switch (action.type) {
    case "SET_ADDRESSES":
      return { ...state, addresses: action.payload };
    case "ADD_ADDRESS":
      return {
        ...state,
        addresses: state.addresses.map((addr) => ({ ...addr, active: false })).concat({
          ...action.payload,
          active: true,
        }),
        showNewAddressForm: false,
        formData: { address: "", city: "", state: "", postalCode: "" },
      };
    case "SELECT_ADDRESS":
      return {
        ...state,
        addresses: state.addresses.map((addr) => ({
          ...addr,
          active: addr.id === action.payload,
        })),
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
  showNewAddressForm: false,
};

export default function PlaceOrderPage() {
  const { cartItems, setCartItems, getTotal } = useContext(CartContext);
  const [state, dispatch] = useReducer(reducer, initialState);
  const navigate = useNavigate();
  const id = useId();

  useEffect(() => {
    placeOrderService().then((response) => {
      dispatch({
        type: "SET_ADDRESSES",
        payload: [{ ...response, id: Date.now(), active: false }],
      });
    });
  }, []);

  const handleChange = (e) => {
    dispatch({ type: "SETFORMDATA", payload: { [e.target.name]: e.target.value } });
  };

  const handleSaveAddress = () => {
    const newAddress = { id: `${id}${Date.now()}`, ...state.formData };
    dispatch({ type: "ADD_ADDRESS", payload: newAddress });
  };

  const handleSelectAddress = (id) => {
    dispatch({ type: "SELECT_ADDRESS", payload: id });
  };

  const handleIncrease = (id) => increaseQuantityService(id, setCartItems);
  const handleDecrease = (id) => decreaseQuantityService(id, setCartItems);
  const handleRemove = (id) => removeFromCartService(id, setCartItems);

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
      <OrderSummary
        cartItems={cartItems}
        onIncrease={handleIncrease}
        onDecrease={handleDecrease}
        onRemove={handleRemove}
        total={getTotal()}
      />

      <h3>Shipping Address</h3>
      {state.addresses.map((addr) => (
        <AddressCard
          key={addr.id}
          address={addr}
          active={addr.active}
          onSelect={handleSelectAddress}
        />
      ))}

      {!state.showNewAddressForm ? (
        <button className="add-address-btn" onClick={() => dispatch({ type: "TOGGLE_FORM" })}>
          Add Address
        </button>
      ) : (
        <NewAddressForm formData={state.formData} onChange={handleChange} onSave={handleSaveAddress} />
      )}

      <button className="placeorder-btn" onClick={handlePlaceOrder}>
        Place Order
      </button>
    </div>
  );
}
