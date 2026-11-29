import React from "react";
import { NavLink } from "react-router-dom";
import "../styles/admin.css";

const AdminNavigation = () => (
    <nav className="admin-navigation" aria-label="Admin navigation">
        <NavLink to="/admin" end>Overview</NavLink>
        <NavLink to="/admin/products">Products</NavLink>
        <NavLink to="/admin/orders">Orders</NavLink>
        <NavLink to="/admin/users">Customers</NavLink>
        <span className="admin-navigation-label">STORE ADMIN</span>
    </nav>
);

export default AdminNavigation;
