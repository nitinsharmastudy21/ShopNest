import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import About from "./pages/About";
import Disclaimer from "./pages/Disclaimer";
import ReturnPolicy from "./pages/ReturnPolicy";
import Login from "./pages/Login";
import Register from "./pages/Register";
import ProductDetail from "./pages/ProductDetail";
import Cart from "./pages/Cart";
import Checkout from "./pages/Checkout";
import Profile from "./pages/Profile";
import OrderSuccess from "./pages/OrderSuccess";
import AdminDashboard from "./admin/AdminDashboard";
import AdminProducts from "./admin/AdminProducts";
import AdminUsers from "./admin/AdminUsers";
import AdminOrders from "./admin/AdminOrders";
import AdminProductForm from "./admin/AdminProductForm";
import AdminLogin from "./pages/AdminLogin";
import RequireAdmin from "./components/RequireAdmin";


export default function App() {
  return (
    <Router>
      <Navbar />
      <main className="app-main">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/shop" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/disclaimer" element={<Disclaimer />} />
          <Route path="/return-policy" element={<ReturnPolicy />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/admin/login" element={<AdminLogin />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/checkout" element={<Checkout />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/order-success" element={<OrderSuccess />} />
          <Route path="/products/:id" element={<ProductDetail/>}/>
          <Route path="/admin" element={<RequireAdmin><AdminDashboard /></RequireAdmin>}/>
          <Route path="/admin/products" element={<RequireAdmin><AdminProducts /></RequireAdmin>}/>
          <Route path="/admin/products/add" element={<RequireAdmin><AdminProductForm /></RequireAdmin>}/>
          <Route path="/admin/products/edit/:id" element={<RequireAdmin><AdminProductForm editing /></RequireAdmin>}/>
          <Route path="/admin/users" element={<RequireAdmin><AdminUsers /></RequireAdmin>}/>
          <Route path="/admin/orders" element={<RequireAdmin><AdminOrders /></RequireAdmin>}/>
        </Routes>
      </main>
      <Footer />
    </Router>
  );
}
