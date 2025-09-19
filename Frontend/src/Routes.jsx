import React from "react";
import { Routes, Route } from "react-router-dom";
import { useAuth } from "./contexts/AuthContext";

// Import your page components
// For example:
// import Home from './pages/Home';
// import Login from './pages/Login';
// import Register from './pages/Register';
// import Dashboard from './pages/Dashboard';

function AppRoutes() {
  const { currentUser } = useAuth();

  return (
    <Routes>
      {/* Define your routes here */}
      {/* 
      <Route path="/" element={<Home />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route 
        path="/dashboard" 
        element={currentUser ? <Dashboard /> : <Navigate to="/login" />} 
      />
      */}

      {/* For testing purposes, you can add a simple route */}
      <Route path="/" element={<div>Home Page</div>} />
    </Routes>
  );
}

export default AppRoutes;
