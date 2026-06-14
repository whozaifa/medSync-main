// src/App.jsx
import React from 'react';
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './pages/Home';
import Login from './pages/Login';
import Signup from './pages/Signup';
import PrivateRoute from './components/PrivateRoute';
import SellerDashboard from './pages/SellerDashboard';
import MedicationRemindersPage from './pages/MedicationRemindersPage';
import VaccinationAlertsPage from './pages/VaccinationAlertsPage';
import MedicationSearchPage from './pages/MedicationSearchPage';
import CartPage from './pages/CartPage'; // Import CartPage
import { CartProvider } from './contexts/CartContext'; 
import CheckoutPage from './pages/CheckoutPage'; // 
import OrderConfirmationPage from './pages/OrderConfirmationPage'; 
import CalorieTrackerPage from './pages/CalorieTrackerPage';
import CommunityPage from './pages/CommunityPage';
import HospitalLocatorPage from './pages/HospitalLocatorPage';
import { Analytics } from '@vercel/analytics/react';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import LandingPage from './pages/LandingPage';

function App() {
  return (
    <Router>
      <CartProvider>
      <Layout>
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />

          {/* Protected Routes */}
          <Route path="/home" element={
            <PrivateRoute userType="user">
              <Home />
            </PrivateRoute>
          } />
          <Route path="/seller/dashboard" element={
            <PrivateRoute userType="seller">
              <SellerDashboard />
            </PrivateRoute>
          } />
          <Route path="/medication-reminders" element={
            <PrivateRoute userType="user">
              <MedicationRemindersPage />
            </PrivateRoute>
          } />
          <Route path="/vaccination-alerts" element={
            <PrivateRoute userType="user">
              <VaccinationAlertsPage />
            </PrivateRoute>
          } />
          <Route path="/medication-search" element={<MedicationSearchPage />} />
          <Route path="/cart" element={ // Add route for CartPage, protected for users
            <PrivateRoute userType="user">
              <CartPage />
            </PrivateRoute>
            
          } />
          <Route path="/cart" element={
              <PrivateRoute userType="user">
                <CartPage />
              </PrivateRoute>
            } />
            <Route path="/checkout" element={ // Add route for CheckoutPage, protected for users
              <PrivateRoute userType="user">
                <CheckoutPage />
              </PrivateRoute>}/>
              <Route path="/order-confirmation" element={<OrderConfirmationPage />} /> 
         <Route path="/calorie-tracker" element={ 
            <PrivateRoute userType="user">
              <CalorieTrackerPage />
            </PrivateRoute>
          } />

          <Route path="/community" element={ // Add route for CommunityPage - Protected for users
            <PrivateRoute userType="user">
              <CommunityPage />
            </PrivateRoute>
          } />

          <Route path="/hospital-locator" element={ // Add route for HospitalLocatorPage - Protected for users
            <PrivateRoute userType="user">
              <HospitalLocatorPage />
            </PrivateRoute>
          } />

          <Route path="/public-page" element={<div>Public Page - Accessible to all</div>} />

        </Routes>
      </Layout>
      </CartProvider>
      <Analytics />
      <ToastContainer position="top-right" autoClose={3000} hideProgressBar={false} newestOnTop closeOnClick pauseOnFocusLoss draggable pauseOnHover theme="colored" />
    </Router>
  );
}

export default App;