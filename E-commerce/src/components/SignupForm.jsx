import React from "react";
import FormInput from "./FormInput";

function SignupForm({ formData, error, onChange, onSubmit }) {
  return (
    <form onSubmit={onSubmit} className="signup-form">
      <FormInput
        label="Name"
        type="text"
        name="name"
        value={formData.name}
        onChange={onChange}
        error={error.name}
      />

      <FormInput
        label="Username"
        type="text"
        name="username"
        value={formData.username}
        onChange={onChange}
        error={error.username}
      />

      <FormInput
        label="Email"
        type="text"
        name="email"
        value={formData.email}
        onChange={onChange}
        error={error.email}
      />

      <FormInput
        label="Password"
        type="password"
        name="password"
        value={formData.password}
        onChange={onChange}
        error={error.password}
      />

      {error.api && <p className="error">{error.api}</p>}

      <button type="submit" className="submit-btn">Sign Up</button>
    </form>
  );
}

export default SignupForm;
