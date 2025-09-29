import React, { useState } from "react";

function Child({ count, onIncrement }) {
  return (
    <div>
      <p>Child received count: {count}</p>
      <button onClick={onIncrement}>Increment from Child</button>
    </div>
  );
}

function Parent() {
  const [count, setCount] = useState(0);

  const handleIncrement = () => {
    setCount((prev) => prev + 1);
  };

  return (
    <div>
      <h1>Parent Count: {count}</h1>
      <Child count={count} onIncrement={handleIncrement} />
    </div>
  );
}

export default Parent;
