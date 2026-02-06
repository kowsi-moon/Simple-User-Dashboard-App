import { useState } from "react";
import Login from "./Components/Login";
import Dashboard from "./Components/Dashboard";

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">

      {isLoggedIn ? (
        <Dashboard logout={() => setIsLoggedIn(false)} />
      ) : (
        <Login login={() => setIsLoggedIn(true)} />
      )}
    </div>
  );
}

export default App;
