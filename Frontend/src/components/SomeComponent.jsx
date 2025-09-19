import React from "react";
import { useAuth } from "../contexts/AuthContext";

function SomeComponent() {
  // Correctly using the hook inside a function component
  const { currentUser, logout } = useAuth();

  return <div>{/* Component content */}</div>;
}

export default SomeComponent;
