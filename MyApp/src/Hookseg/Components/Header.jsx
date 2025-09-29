import React from "react";

export default function Header({ toggleTheme, theme }) {
  return (
    <header style={{ marginBottom: "20px" }}>
      <h1>Posts App</h1>
      <button onClick={toggleTheme}>Toggle Theme ({theme})</button>
    </header>
  );
}
