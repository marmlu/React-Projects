import { useState } from "react";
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
    <div>
      <h1>Simple Counter</h1>
      <p>{count}</p>
      <button onClick={handleIncreament}>Increament</button>
      <button onClick={handleDecrement}>Decrement</button>
      <button onClick={handleReset}>Reset</button>
    </div>
  );
}
export default App;
