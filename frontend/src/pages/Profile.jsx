import React, { useContext, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";
import { API_BASE_URL } from "../api";
import "../styles/profile.css";

const Profile = () => {
    const { user, login, logout } = useContext(AuthContext);
    const navigate = useNavigate();
    const [orders, setOrders] = useState([]);
    const [ordersLoading, setOrdersLoading] = useState(true);
    const [ordersError, setOrdersError] = useState("");
    const [form, setForm] = useState({ name: user?.name || "", email: user?.email || "" });
    const [editing, setEditing] = useState(false);
    const [saving, setSaving] = useState(false);
    const [notice, setNotice] = useState("");
    const [profileError, setProfileError] = useState("");

    useEffect(() => {
        if (!user) {
            navigate("/login");
            return;
        }
        setForm({ name: user.name || "", email: user.email || "" });
        const loadOrders = async () => {
            setOrdersLoading(true);
            setOrdersError("");
            try {
                const response = await fetch(`${API_BASE_URL}/api/orders/myorders`, {
                    headers: { Authorization: `Bearer ${user.token}` }
                });
                const data = await response.json();
                if (!response.ok) throw new Error(data.message || "Could not load your orders.");
                setOrders(Array.isArray(data) ? data : []);
            } catch (error) {
                setOrdersError(error.message || "Could not load your orders.");
            } finally {
                setOrdersLoading(false);
            }
        };
        loadOrders();
    }, [user, navigate]);

    if (!user) return null;

    const handleProfileSave = async (event) => {
        event.preventDefault();
        const name = form.name.trim();
        const email = form.email.trim();
        if (!name) {
            setProfileError("Name is required.");
            return;
        }
        if (!email) {
            setProfileError("Email address is required.");
            return;
        }
        setSaving(true);
        setProfileError("");
        setNotice("");
        try {
            const response = await fetch(`${API_BASE_URL}/api/auth/profile`, {
                method: "PUT",
                headers: {
                    "Content-Type": "application/json",
                    Authorization: `Bearer ${user.token}`
                },
                body: JSON.stringify({ name, email })
            });
            const data = await response.json();
            if (!response.ok) throw new Error(data.message || "Could not save your profile.");
            login({ ...user, ...data });
            setForm({ name: data.name, email: data.email });
            setEditing(false);
            setNotice("Your profile has been updated.");
        } catch (error) {
            setProfileError(error.message || "Could not save your profile.");
        } finally {
            setSaving(false);
        }
    };

    const cancelEditing = () => {
        setForm({ name: user.name || "", email: user.email || "" });
        setEditing(false);
        setProfileError("");
    };

    const initials = (user.name || user.email || "U")
        .split(/\s+/)
        .slice(0, 2)
        .map(part => part[0])
        .join("")
        .toUpperCase();

    return (
        <main className="profile-page">
            <header className="profile-heading">
                <span className="profile-eyebrow">YOUR ACCOUNT</span>
                <h1>My profile</h1>
                <p>Manage your personal details and keep track of your orders.</p>
            </header>

            <div className="profile-layout">
                <section className="profile-card profile-account-card">
                    <div className="profile-card-heading">
                        <div className="profile-avatar" aria-hidden="true">{initials}</div>
                        <div>
                            <h2>{user.name}</h2>
                            <p>{user.role === "admin" ? "ShopNest administrator" : "ShopNest customer"}</p>
                        </div>
                    </div>

                    {notice && <p className="profile-notice" role="status">{notice}</p>}
                    {profileError && <p className="profile-error" role="alert">{profileError}</p>}

                    <form className="profile-form" onSubmit={handleProfileSave}>
                        <label htmlFor="profile-name">Full name</label>
                        <input
                            id="profile-name"
                            value={editing ? form.name : user.name}
                            onChange={event => setForm({ ...form, name: event.target.value })}
                            maxLength={80}
                            autoComplete="name"
                            readOnly={!editing}
                            required
                        />

                        <label htmlFor="profile-email">Email address</label>
                        <input
                            id="profile-email"
                            type="email"
                            value={editing ? form.email : user.email}
                            onChange={event => setForm({ ...form, email: event.target.value })}
                            autoComplete="email"
                            readOnly={!editing}
                            required
                        />

                        <label htmlFor="profile-role">Account type</label>
                        <input id="profile-role" value={user.role || "Customer"} readOnly />

                        {editing ? (
                            <div className="profile-form-actions">
                                <button className="profile-primary-button" type="submit" disabled={saving}>
                                    {saving ? "Saving…" : "Save changes"}
                                </button>
                                <button className="profile-secondary-button" type="button" onClick={cancelEditing} disabled={saving}>
                                    Cancel
                                </button>
                            </div>
                        ) : (
                            <button className="profile-primary-button" type="button" onClick={() => { setEditing(true); setNotice(""); }}>
                                Edit profile
                            </button>
                        )}
                    </form>

                    <button className="profile-signout-button" type="button" onClick={() => { logout(); navigate("/login"); }}>
                        Sign out
                    </button>
                </section>

                <section className="profile-orders-section">
                    <div className="profile-orders-heading">
                        <div>
                            <span className="profile-eyebrow">PURCHASES</span>
                            <h2>Order history</h2>
                        </div>
                        {!ordersLoading && <span className="profile-order-count">{orders.length} {orders.length === 1 ? "order" : "orders"}</span>}
                    </div>

                    {ordersLoading ? (
                        <div className="profile-empty-state">Loading your orders…</div>
                    ) : ordersError ? (
                        <div className="profile-empty-state profile-error" role="alert">{ordersError}</div>
                    ) : orders.length === 0 ? (
                        <div className="profile-empty-state">
                            <span className="profile-empty-icon" aria-hidden="true">▤</span>
                            <h3>No orders yet</h3>
                            <p>Your purchases will appear here after you place an order.</p>
                            <button className="profile-primary-button" type="button" onClick={() => navigate("/shop")}>
                                Explore products
                            </button>
                        </div>
                    ) : (
                        <div className="profile-order-list">
                            {orders.map(order => (
                                <article className="profile-order-card" key={order._id}>
                                    <div className="profile-order-topline">
                                        <div>
                                            <span className="profile-order-label">ORDER</span>
                                            <h3>#{order._id.slice(-8).toUpperCase()}</h3>
                                        </div>
                                        <span className={`profile-order-status status-${order.status}`}>
                                            {order.status}
                                        </span>
                                    </div>
                                    <p className="profile-order-date">
                                        {new Date(order.createdAt).toLocaleDateString("en-IN", {
                                            day: "numeric",
                                            month: "short",
                                            year: "numeric"
                                        })}
                                    </p>
                                    <div className="profile-order-products">
                                        {(order.items || []).map((item, index) => (
                                            <div className="profile-order-product" key={`${item.productId?._id || index}`}>
                                                {item.productId?.imageUrl && <img src={item.productId.imageUrl} alt="" />}
                                                <span>{item.productId?.name || "Product"} <small>× {item.qty}</small></span>
                                                <strong>₹{(Number(item.price) * Number(item.qty)).toLocaleString("en-IN")}</strong>
                                            </div>
                                        ))}
                                    </div>
                                    <div className="profile-order-total">
                                        <span>Total paid</span>
                                        <strong>₹{Number(order.totalAmount).toLocaleString("en-IN", { minimumFractionDigits: 2 })}</strong>
                                    </div>
                                </article>
                            ))}
                        </div>
                    )}
                </section>
            </div>
        </main>
    );
};

export default Profile;