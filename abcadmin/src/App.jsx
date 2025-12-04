import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './components/AuthContext';
import LoginScreen from './components/LoginScreen';
import AdminDashboard from './components/AdminDashboard/AdminDashboard';
import ProtectedRoute from './components/Common/ProtectedRoute';

function AppContent() {
  const { isAuthenticated } = useAuth();

  return (
    <Routes>
      <Route 
        path="/login" 
        element={!isAuthenticated ? <LoginScreen /> : <Navigate to="/" />} 
      />
      
      <Route element={<ProtectedRoute />}>
        <Route 
          path="/" 
          element={<Navigate to="/admin" />}
        />
        
        <Route 
          path="/admin/*" 
          element={<AdminDashboard />}
        />
      </Route>
    </Routes>
  );
}

export default function App() {
  return (
    <Router>
      <AuthProvider>
        <AppContent />
      </AuthProvider>
    </Router>
  );
}