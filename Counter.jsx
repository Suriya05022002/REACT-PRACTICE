// Task 04 – useState
// Beginner
// - Folder: 04-USESTATE
// - File: Counter.jsx
// Requirements:
// 1. Initial count = 0.
// 2. Increment button (+1).
// 3. Decrement button (-1).
// 4. Reset button (0).
// 5. Use useState and onClick.

import { useState } from "react";

function Incredec() {
  const [Count, setCount] = useState(0);
  const Increment = () => {
    setCount(Count + 1);
  };

  {
    return (
      <>
        <h1>INCREMENT DECREMENT </h1>
        <h1>Count:{Count}</h1>
        <button onClick= {Increment}>
          INCREMENT
        </button>
      </>
    );
  }
}
export default Incredec;
