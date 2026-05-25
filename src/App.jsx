import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, AuthContext } from './context/AuthContext';
import LandingPage from './pages/LandingPage';
import Dashboard from './pages/Dashboard';
import AuthModal from './components/AuthModal';
import DemoModal from './components/DemoModal';

// Protected Route Wrapper
const ProtectedRoute = ({ children }) => {
  const { user, loading } = React.useContext(AuthContext);
  if (loading) return null;
  if (!user) return <Navigate to="/" replace />;
  return children;
};

export default function App() {
  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [demoModalOpen, setDemoModalOpen] = useState(false);

  return (
    <AuthProvider>
      <Router>
        <Routes>
          {/* Landing Page Route */}
          <Route path="/" element={
            <LandingPage 
              onOpenAuth={() => setAuthModalOpen(true)} 
              onOpenDemo={() => setDemoModalOpen(true)} 
            />
          } />

          {/* Protected Dashboard Route */}
          <Route path="/dashboard/*" element={
            <ProtectedRoute>
              <Dashboard />
            </ProtectedRoute>
          } />
        </Routes>

        {/* Global Modals must be inside Router to use useNavigate */}
        <AuthModal isOpen={authModalOpen} onClose={() => setAuthModalOpen(false)} />
        <DemoModal isOpen={demoModalOpen} onClose={() => setDemoModalOpen(false)} />
      </Router>
    </AuthProvider>
  );
}
