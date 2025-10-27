import React from "react";
import FormInput from "./FormInput";

function LoginForm({ formData, error, onChange, onSubmit }) {
  return (
    <form onSubmit={onSubmit} className="login-form">
      <FormInput
        label="Username"
        type="text"
        name="username"
        value={formData.username}
        onChange={onChange}
        error={error.username}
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

      <button type="submit" className="submit-btn">Login</button>
    </form>
  );
}

export default LoginForm;
