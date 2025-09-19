import React from "react";
import { Routes, Route } from "react-router-dom";
import RoadmapGenerator from "./components/RoadmapGenerator";
import Register from "./components/auth/Register";

export default function App() {
  return (
    <div className="App">
      <Routes>
        <Route path="/" element={<RoadmapGenerator />} />
        <Route path="/register" element={<Register />} />
      </Routes>
    </div>
  );
}
