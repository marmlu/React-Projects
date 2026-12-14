import { useState } from "react";
function App() {
  const [count, setCount] = useState(0);
  function handleIncreament() {
    setCount(count + 1);
  }
  function handleDecrement() {
    setCount(count - 1);
  }
  return (
    <div>
      <h1>Simple Counter</h1>
      <p>{count}</p>
      <button onClick={handleIncreament}>Increament</button>
      <button onClick={handleDecrement}>Decrement</button>
    </div>
  );
}
