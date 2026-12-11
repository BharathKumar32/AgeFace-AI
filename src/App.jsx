import React from "react";
import { HashRouter, Routes, Route, Navigate } from "react-router-dom";
import { AuthProvider } from "./AuthContext";
      
import ProtectedRoute from "./ProtectedRoute";       
import Auth from "./Auth";                           
import Ai from "./Ai";                               


function App() {
  return (
    <AuthProvider>
      <HashRouter>
        <Routes>
          {/* Default route → redirect to auth */}
          <Route path="/" element={<Navigate to="/auth" />} />

          {/* Auth page (Login + Sign Up) */}
          <Route path="/auth" element={<Auth />} />

          {/* Protected Aging App */}
          <Route
            path="/app"
            element={
              <ProtectedRoute>
                <Ai />
              </ProtectedRoute>
            }
          />
        </Routes>
      </HashRouter>
    </AuthProvider>
  );
}

export default App;

