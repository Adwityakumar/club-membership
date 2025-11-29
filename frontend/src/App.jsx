import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import './App.css';


import { AuthProvider } from './pages/AuthContext'; // Your context provider
import Navbar from './components/Navbar';

import HomePage from './pages/HomePage';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import ClubsPage from './pages/ClubsPage';
import EventsPage from './pages/EventsPage';
import AnnouncementsPage from './pages/AnnouncementsPage';
import MembershipsPage from './pages/MembershipsPage';

// Optional: Protected Route component for private pages
function ProtectedRoute({ children }) {
  // Replace this with your real auth logic
  const isAuthenticated = !!localStorage.getItem('token');
  return isAuthenticated ? children : <LoginPage />;
}

function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Navbar />
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />
          <Route path="/clubs" element={ <ClubsPage />} />

          {/* Protected Routes */}
          <Route path="/events" element={
            <ProtectedRoute>
              <EventsPage />
            </ProtectedRoute>
          } />
          <Route path="/announcements" element={
            <ProtectedRoute>
              <AnnouncementsPage />
            </ProtectedRoute>
          } />
          <Route path="/memberships" element={
            <ProtectedRoute>
              <MembershipsPage />
            </ProtectedRoute>
          } />

          {/* Optionally, add 404 route */}
          <Route path="*" element={<div>404 - Page Not Found</div>} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}

export default App;
