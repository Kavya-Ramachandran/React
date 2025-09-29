import React, { useContext } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { ThemeProvider, ThemeContext } from "./Hookseg/Context/ThemeContext";
import Header from "./Hookseg/Components/Header";
import PostList from "./Hookseg/Components/Post";
import ErrorBoundary from "./Hookseg/Components/ErrorBoundary";

export default function App() {
  return (
    <ThemeProvider>
      <ErrorBoundary>
        <Router>
          <MainApp />
        </Router>
      </ErrorBoundary>
    </ThemeProvider>
  );
}

function MainApp() {
  const { theme, toggleTheme } = useContext(ThemeContext);

  // Make sure theme exists before using it
  const appStyle =
    theme === "light"
      ? { background: "#f9f9f9", color: "#222", minHeight: "100vh", padding: "20px" }
      : { background: "#333", color: "#f9f9f9", minHeight: "100vh", padding: "20px" };

  return (
    <div style={appStyle}>
      <Header toggleTheme={toggleTheme} theme={theme} />
      <Routes>
        <Route path="/" element={<PostList />} />
      </Routes>
    </div>
  );
}
