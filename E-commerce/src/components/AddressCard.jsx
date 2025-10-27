import React from "react";

function AddressCard({ address, active, onSelect }) {
  return (
    <div
      className={`address-card ${active ? "active" : ""}`}
      onClick={() => onSelect(address.id)}
    >
      <p>
        {address.address}, {address.city}, {address.state} - {address.postalCode}
      </p>
    </div>
  );
}

export default AddressCard;
