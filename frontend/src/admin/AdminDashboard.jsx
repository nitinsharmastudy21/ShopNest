import React, { useContext, useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";
import { API_BASE_URL } from "../api";
import "../styles/admin.css";

const AdminDashboard = () => {
    const { user } = useContext(AuthContext);
    const [stats, setStats] = useState(null);
    const [error, setError] = useState("");

    useEffect(() => {
        const fetchStats = async () => {
            try {
                const response = await fetch(`${API_BASE_URL}/api/analytics`, {
                    headers: { Authorization: `Bearer ${user?.token || ""}` }
                });
                const data = await response.json();
                if (!response.ok) throw new Error(data.message || "Could not load dashboard data.");
                setStats(data);
            } catch (requestError) {
                setError(requestError.message || "Could not load dashboard data.");
            }
        };
        fetchStats();
    }, [user]);

    const summaryCards = [
        { label: "Total products", value: stats?.totalProducts, to: "/admin/products", action: "Manage products" },
        { label: "Customer accounts", value: stats?.totalUsers, to: "/admin/users", action: "View customers" },
        { label: "Total orders", value: stats?.totalOrders, to: "/admin/orders", action: "Manage orders" },
        {
            label: "Total revenue",
            value: stats ? `₹${Number(stats.totalRevenue).toLocaleString("en-IN")}` : undefined,
            to: "/admin/orders",
            action: "Review orders"
        }
    ];

    return (
        <main className="admin-page">
            <header className="admin-page-heading">
                <div>
                    <span className="admin-eyebrow">SHOPNEST CONTROL CENTER</span>
                    <h1>Store overview</h1>
                    <p>Manage your catalog, customers, and fulfillment from one place.</p>
                </div>
                <Link className="admin-primary-button" to="/admin/products/add">＋ Add product</Link>
            </header>

            {error && <p className="admin-error" role="alert">{error}</p>}

            <section className="admin-stat-grid" aria-label="Store statistics">
                {summaryCards.map(card => (
                    <article className="admin-stat-card" key={card.label}>
                        <span>{card.label}</span>
                        <strong>{card.value === undefined ? "—" : card.value}</strong>
                        <Link to={card.to}>{card.action} <span aria-hidden="true">→</span></Link>
                    </article>
                ))}
            </section>

            <section className="admin-quick-actions">
                <h2>Quick access</h2>
                <div>
                    <Link to="/admin/products">Product catalog <span>View, edit, or remove products</span></Link>
                    <Link to="/admin/orders">Order fulfillment <span>Review orders and update status</span></Link>
                    <Link to="/admin/users">Customer directory <span>Search registered accounts</span></Link>
                </div>
            </section>
        </main>
    );
};

export default AdminDashboard;
