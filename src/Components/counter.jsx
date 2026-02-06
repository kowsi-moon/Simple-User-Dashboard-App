import { useState } from "react";

function Counter() {
  const [count, setCount] = useState(0);

  return (
    <div className="text-center">
      <p className="text-lg font-medium mb-2">Count: {count}</p>

      <button
        onClick={() => setCount(count + 1)}
        className="bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded-lg"
      >
        Increase
      </button>
    </div>
  );
}

export default Counter;
