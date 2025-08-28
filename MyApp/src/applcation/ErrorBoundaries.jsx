import React from "react";
import { ErrorBoundary } from "react-error-boundary";

const Errofunction = ({ error, resetErrorBoundary }) => {
    console.log(error);
    
  return (
    <div>
      <p style={{ color: "red" }}>Error: {error}</p>
      <button type="button" onClick={resetErrorBoundary}>
        Reset
      </button>
    </div>
  );
};

const Errorcheck = ({ children }) => {
  return (
    <ErrorBoundary FallbackComponent={Errofunction}>
      {children}
    </ErrorBoundary>
  );
};

export default Errorcheck;
