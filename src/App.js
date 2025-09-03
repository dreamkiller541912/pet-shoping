import React, { useState } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

// Components
import Navbar from "./components/Navbar";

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

function App() {
  const [cart, setCart] = useState([]); // global cart

  return (
    <Router>
      <Navbar cart={cart} />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<SignUp />} />
        <Route path="/shop" element={<Shop />} />
        <Route path="/cat-food" element={<CatFood cart={cart} setCart={setCart} />} />
        <Route path="/dog-food" element={<DogFood cart={cart} setCart={setCart} />} />
        <Route path="/fish-food" element={<FishFood cart={cart} setCart={setCart} />} />
        <Route path="/bird-food" element={<BirdFood crt={cart} setCart={setCart} />} />
        <Route path="/cart" element={<Cart cart={cart} setCart={setCart} />} />
        <Route path="/payment" element={<PaymentPage cart={cart} setCart={setCart} />} />
      </Routes>
    </Router>
  );
}

export default App;
