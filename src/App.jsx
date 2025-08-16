import React from "react";
import Dashboard from "./components/Dashboard";

function App() {
  const currentUser = "Alice";
  return <Dashboard currentUser={currentUser} />;
}

export default App;
