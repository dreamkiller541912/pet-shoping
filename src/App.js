import React, { useState } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

// Components
import Navbar from "./components/Navbar";
import ProtectedRoute from "./components/ProtectedRoute";

// Pages
import Home from "./pages/Home";
import Login from "./pages/Login";
import SignUp from "./pages/SignUp";
import Shop from "./pages/Shop";
import CatFood from "./pages/CatFood";
import DogFood from "./pages/DogFood";
import FishFood from "./pages/FishFood";
import BirdFood from "./pages/BirdFood";
import Cart from "./pages/Cart";
import PaymentPage from "./pages/PaymentPage";

// Admin
import AdminHome from "./admin/AdminHome";
import UserManagement from "./admin/UserManagement";
import ProductManagement from "./admin/ProductManagement";
import CategoryManagement from "./admin/CategoryManagement";
import Reports from "./admin/Reports";
import OrderManagement from "./admin/OrderManagement";

function App() {
  const [cart, setCart] = useState([]);

  // Load logged-in user from localStorage
  const [user, setUser] = useState(() => {
    const savedUser = localStorage.getItem("user");
    return savedUser ? JSON.parse(savedUser) : null;
  });

  return (
    <Router>
      <Navbar cart={cart} user={user} setUser={setUser} />
      <Routes>
        {/* Public routes */}
        <Route path="/" element={<Home user={user} />} />
        <Route path="/login" element={<Login setUser={setUser} />} />
        <Route path="/signup" element={<SignUp setUser={setUser} />} />

        {/* Protected Shop page */}
        <Route
          path="/shop"
          element={
            <ProtectedRoute user={user}>
              <Shop />
            </ProtectedRoute>
          }
        />

        {/* Protected product pages (logged-in users only) */}
        <Route
          path="/catfood"
          element={
            <ProtectedRoute user={user}>
              <CatFood cart={cart} setCart={setCart} />
            </ProtectedRoute>
          }
        />
        <Route
          path="/dogfood"
          element={
            <ProtectedRoute user={user}>
              <DogFood cart={cart} setCart={setCart} />
            </ProtectedRoute>
          }
        />
        <Route
          path="/fishfood"
          element={
            <ProtectedRoute user={user}>
              <FishFood cart={cart} setCart={setCart} />
            </ProtectedRoute>
          }
        />
        <Route
          path="/birdfood"
          element={
            <ProtectedRoute user={user}>
              <BirdFood cart={cart} setCart={setCart} />
            </ProtectedRoute>
          }
        />

        {/* Cart & Payment (protected) */}
        <Route
          path="/cart"
          element={
            <ProtectedRoute user={user}>
              <Cart cart={cart} setCart={setCart} />
            </ProtectedRoute>
          }
        />
        <Route
          path="/payment"
          element={
            <ProtectedRoute user={user}>
              <PaymentPage cart={cart} setCart={setCart} />
            </ProtectedRoute>
          }
        />

        {/* Admin (admin-only routes) */}
        <Route
          path="/admin"
          element={
            <ProtectedRoute user={user} adminOnly>
              <AdminHome />
            </ProtectedRoute>
          }
        />
        <Route
          path="/admin/users"
          element={
            <ProtectedRoute user={user} adminOnly>
              <UserManagement />
            </ProtectedRoute>
          }
        />
        <Route
          path="/admin/products"
          element={
            <ProtectedRoute user={user} adminOnly>
              <ProductManagement />
            </ProtectedRoute>
          }
        />
        <Route
          path="/admin/categories"
          element={
            <ProtectedRoute user={user} adminOnly>
              <CategoryManagement />
            </ProtectedRoute>
          }
        />
        <Route
          path="/admin/reports"
          element={
            <ProtectedRoute user={user} adminOnly>
              <Reports />
            </ProtectedRoute>
          }
        />
        <Route
          path="/admin/orders"
          element={
            <ProtectedRoute user={user} adminOnly>
              <OrderManagement />
            </ProtectedRoute>
          }
        />
      </Routes>
    </Router>
  );
}

export default App;
