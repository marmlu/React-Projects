import { useState } from "react";
import "./App.css";
function App() {
  const [count, setCount] = useState(0);
  function handleIncreament() {
    setCount((prevCount) => prevCount + 1);
  }
  function handleDecrement() {
    setCount((prevCount) => prevCount - 1);
  }
  function handleReset() {
    setCount(0);
  }
  return (
    <div className="counter-container">
      <div className="counter-card">
        <h1>Simple Counter</h1>
        <p className="counter-value">{count}</p>
        <button onClick={handleIncreament}>Increament</button>
        <button onClick={handleDecrement}>Decrement</button>
        <button onClick={handleReset}>Reset</button>
      </div>
    </div>
  );
}
export default App;
