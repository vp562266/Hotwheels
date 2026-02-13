import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate, useLocation, useNavigate } from 'react-router-dom';
import '@fortawesome/fontawesome-free/css/all.min.css';
import Home from './pages/Home';
import Services from './pages/Services';
import About from './pages/About';
import Contact from './pages/Contact';
import CarMarket from './pages/CarMarket';
import AddCar from './pages/AddCar';
import CarDetails from './pages/CarDetails';
import Auth from './pages/Auth';
import Safety from './pages/Safety';
import Profile from './pages/Profile';
import UpdateCar from './pages/UpdateCar';
import Header from './components/Header';
import Footer from './components/Footer';
import NotFound from './components/NotFound';

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(
    () => Boolean(localStorage.getItem('token'))
  );
  const location = useLocation();

  // Protected Route component
  const ProtectedRoute = ({ children }) => {
    return isAuthenticated ? children : (
      <Navigate to="/login" state={{ from: location }} replace />
    );
  };

  return (
    <>
      <Header isAuthenticated={isAuthenticated} />
      
      <Routes location={location}>
        {/* Public routes */}
        <Route path="/auth" element={<Auth />} />
        <Route path="/login" element={<Navigate to="/auth" replace />} />
        <Route path="/register" element={<Navigate to="/auth?mode=register" replace />} />

        {/* Protected routes */}
        <Route path="/profile" element={<Profile />}/>
        <Route path="/add-car" element={
          <ProtectedRoute>
            <AddCar />
          </ProtectedRoute>
        }/>

        {/* Public routes */}
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/services" element={<Services />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/safety" element={<Safety />} />
        <Route path="/car-market" element={<CarMarket />} />
        <Route path="/car/:id" element={<CarDetails />} />
        <Route path="/edit-car/:id" element={<UpdateCar />} />
        <Route path="*" element={<NotFound />} />
        </Routes>
      <Footer />
    </>
  );
}

export default function AppWrapper() {
  return (
    <Router>
      <App />
    </Router>
  );
}