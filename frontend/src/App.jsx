import { Children, useState } from "react";
import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import Login from "./pages/login";
import Register from "./pages/register.jsx";
import Dashboard from "./pages/dashboard.jsx";

function App() {
  const PrivateRoute = ({ children }) => {
    const token = localStorage.getItem("token");

    return token ? children : <Navigate to="/login" replace />;
  };

  //  Public Route
  const PublicRoute = ({ children }) => {
    const token = localStorage.getItem("token");

    return token ? <Navigate to="/dashboard" replace /> : children;
  };
  return (
    <>
      <BrowserRouter>
        <Routes>
          {/* Default → redirect based on auth */}
          <Route path="/" element={<Navigate to="/dashboard" replace />} />

          {/* Public routes */}
          <Route
            path="/login"
            element={
              <PublicRoute>
                <Login />
              </PublicRoute>
            }
          />
          <Route path="/register" element={<Register />} />

          {/* Protected routes */}
          <Route
            path="/dashboard"
            element={
              <PrivateRoute>
                <Dashboard />
              </PrivateRoute>
            }
          />

          {/* 404 fallback */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </BrowserRouter>
    </>
  );
}

export default App;
