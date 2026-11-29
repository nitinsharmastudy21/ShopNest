import React, { useCallback, useContext, useEffect, useState } from "react";
import { AuthContext } from "../context/AuthContext";
import { API_BASE_URL } from "../api";
import "../styles/admin.css";

const orderStatuses = ["pending", "shipped", "delivered"];

const AdminOrders = () => {
    const { user } = useContext(AuthContext);
    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);
    const [busyId, setBusyId] = useState("");
    const [error, setError] = useState("");

    const loadOrders = useCallback(async () => {
        setLoading(true);
        setError("");
        try {
            const response = await fetch(`${API_BASE_URL}/api/orders`, {
                headers: { Authorization: `Bearer ${user.token}` }
            });
            const data = await response.json();
            if (!response.ok) throw new Error(data.message || "Could not load orders.");
            setOrders(Array.isArray(data) ? data : []);
        } catch (requestError) {
            setError(requestError.message || "Could not load orders.");
        } finally {
            setLoading(false);
        }
    }, [user]);

    useEffect(() => {
        if (user) loadOrders();
    }, [user, loadOrders]);

    const updateStatus = async (orderId, status) => {
        setBusyId(orderId);
        setError("");
        try {
            const response = await fetch(`${API_BASE_URL}/api/orders/${orderId}/status`, {
                method: "PUT",
                headers: {
                    "Content-Type": "application/json",
                    Authorization: `Bearer ${user.token}`
                },
                body: JSON.stringify({ status })
            });
            const data = await response.json();
            if (!response.ok) throw new Error(data.message || "Could not update order status.");
            setOrders(current => current.map(order =>
                order._id === orderId ? { ...order, status: data.order.status } : order
            ));
        } catch (requestError) {
            setError(requestError.message || "Could not update order status.");
        } finally {
            setBusyId("");
        }
    };

    return (
        <main className="admin-page">
            <header className="admin-page-heading">
                <div>
                    <span className="admin-eyebrow">FULFILLMENT</span>
                    <h1>Orders</h1>
                    <p>Review purchases and update their fulfillment status.</p>
                </div>
                <span className="admin-result-count">{orders.length} total orders</span>
            </header>

            {error && <p className="admin-error" role="alert">{error}</p>}
            {loading ? (
                <p className="admin-feedback">Loading orders…</p>
            ) : orders.length === 0 ? (
                <section className="admin-empty-state">
                    <h2>No orders yet</h2>
                    <p>Orders placed by customers will appear here.</p>
                </section>
            ) : (
                <div className="admin-table-wrap">
                    <table className="admin-table">
                        <thead>
                            <tr>
                                <th scope="col">Order</th>
                                <th scope="col">Customer</th>
                                <th scope="col">Date</th>
                                <th scope="col">Total</th>
                                <th scope="col">Status</th>
                            </tr>
                        </thead>
                        <tbody>
                            {orders.map(order => (
                                <tr key={order._id}>
                                    <td>
                                        <strong>#{order._id.slice(-8).toUpperCase()}</strong>
                                        <div className="admin-order-items">
                                            {(order.items || []).map((item, index) => (
                                                <span key={`${item.productId}-${index}`}>
                                                    {item.productId?.name || "Product"} × {item.qty}
                                                </span>
                                            ))}
                                        </div>
                                    </td>
                                    <td>
                                        <strong>{order.user?.name || "Customer"}</strong>
                                        <div className="admin-muted">{order.user?.email || ""}</div>
                                    </td>
                                    <td>{new Date(order.createdAt).toLocaleDateString("en-IN")}</td>
                                    <td>₹{Number(order.totalAmount).toLocaleString("en-IN", { minimumFractionDigits: 2 })}</td>
                                    <td>
                                        <label>
                                            <span className="admin-sr-only">Update order status</span>
                                            <select
                                                className="admin-status-select"
                                                value={order.status}
                                                disabled={busyId === order._id}
                                                onChange={event => updateStatus(order._id, event.target.value)}
                                            >
                                                {orderStatuses.map(status => (
                                                    <option key={status} value={status}>
                                                        {status[0].toUpperCase() + status.slice(1)}
                                                    </option>
                                                ))}
                                            </select>
                                        </label>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            )}
        </main>
    );
};

export default AdminOrders;
