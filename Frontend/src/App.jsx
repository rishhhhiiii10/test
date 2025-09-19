import React from "react";
import { BrowserRouter as Router } from "react-router-dom";
import { AuthProvider } from "./contexts/AuthContext";
// Import your actual routes component instead of "YourRoutes"
// If you have a file like src/Routes.jsx, use:
import Routes from "./Routes";
// Or if you have a file in components folder like src/components/Routes.jsx, use:
// import Routes from './components/Routes';

function App() {
  return (
    <AuthProvider>
      <Router>
        <Routes />
      </Router>
    </AuthProvider>
  );
}

export default App;
