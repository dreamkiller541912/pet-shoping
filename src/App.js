import React, { useState } from "react";
import { BrowserRouter as Router, Routes, Route, useLocation } from "react-router-dom";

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
import OrderHistory from "./pages/OrderHistory";  
// Admin
import AdminHome from "./admin/AdminHome";
import UserManagement from "./admin/UserManagement";
import ProductManagement from "./admin/ProductManagement";
import CategoryManagement from "./admin/CategoryManagement";
import Reports from "./admin/Reports";
import OrderManagement from "./admin/OrderManagement";

// Wrapper to conditionally render Navbar
function Layout({ children, cart, user, setUser }) {
  const location = useLocation();
  const hideNavbar = location.pathname === "/login" || location.pathname === "/signup";

  return (
    <>
      {!hideNavbar && <Navbar cart={cart} user={user} setUser={setUser} />}
      {children}
    </>
  );
}

function App() {
  const [cart, setCart] = useState([]);

  const [user, setUser] = useState(() => {
    const savedUser = localStorage.getItem("user");
    return savedUser ? JSON.parse(savedUser) : null;
  });

  return (
    <Router>
      <Layout cart={cart} user={user} setUser={setUser}>
        <Routes>
          {/* Public routes */}
          <Route path="/" element={<Home user={user} />} />
          <Route path="/login" element={<Login setUser={setUser} />} />
          <Route path="/signup" element={<SignUp setUser={setUser} />} />

          {/* Protected shop & product pages */}
          <Route
            path="/shop"
            element={
              <ProtectedRoute user={user}>
                <Shop />
              </ProtectedRoute>
            }
          />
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

          {/* Cart & Payment */}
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
          <Route
            path="/orders"
            element={
              <ProtectedRoute user={user}>
                <OrderHistory />
              </ProtectedRoute>
            }
          />

          {/* Admin routes */}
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
      </Layout>
    </Router>
  );
}

export default App;

