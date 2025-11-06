import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import './index.css'

import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import SwapRequests from "./pages/SwapRequests";
import SwappableSlot from "./pages/SwappableSlot";

import { AuthProvider } from "./context/AuthContext";
import ProtectedRoute from "./components/ProtectedRoute";

function App() {
  return (
      <AuthProvider>
        <Router>
          <Navbar />
          <Routes>
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            {/* Public root route */}
            <Route path="/" element={<Home />} />

            {/* Protected Routes */}
            <Route
              path="/dashboard"
              element={<ProtectedRoute element={<Dashboard />} />}
            />
            <Route
              path="/swappable-slots"
              element={<ProtectedRoute element={<SwappableSlot />} />}
            />
            <Route
              path="/swap-requests"
              element={<ProtectedRoute element={<SwapRequests />} />}
            />
            {/* Fallback - redirect to home for unknown paths */}
            <Route path="*" element={<Home />} />
          </Routes>
        </Router>
      </AuthProvider>
  );
}

export default App;
