import React from 'react';

function DemoComponent() {
  console.log("Mounted");
  return <div>Hello Strict Mode</div>;
}

function App() {
  return (
    <React.StrictMode>
      <DemoComponent />
    </React.StrictMode>
  );
}
