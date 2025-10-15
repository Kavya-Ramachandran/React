import React from "react";

function NewAddressForm({ formData, onChange, onSave }) {
  return (
    <div className="new-address-form">
      <label>Address:</label>
      <input
        type="text"
        name="address"
        placeholder="Address"
        value={formData.address}
        onChange={onChange}
      />

      <label>City:</label>
      <input
        type="text"
        name="city"
        placeholder="City"
        value={formData.city}
        onChange={onChange}
      />

      <label>State:</label>
      <input
        type="text"
        name="state"
        placeholder="State"
        value={formData.state}
        onChange={onChange}
      />

      <label>PostalCode:</label>
      <input
        type="text"
        name="postalCode"
        placeholder="Postal Code"
        value={formData.postalCode}
        onChange={onChange}
      />

      <button onClick={onSave}>Save Address</button>
    </div>
  );
}

export default NewAddressForm;
