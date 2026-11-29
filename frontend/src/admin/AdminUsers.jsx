import React, { useContext, useEffect, useState } from "react";
import { AuthContext } from "../context/AuthContext";
import { API_BASE_URL } from "../api";
import "../styles/admin.css";

const AdminUsers = () => {
    const { user } = useContext(AuthContext);
    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [query, setQuery] = useState("");

    useEffect(() => {
        if (!user) return;
        const loadUsers = async () => {
            setLoading(true);
            setError("");
            try {
                const response = await fetch(`${API_BASE_URL}/api/auth/users`, {
                    headers: { Authorization: `Bearer ${user.token}` }
                });
                const data = await response.json();
                if (!response.ok) throw new Error(data.message || "Could not load customers.");
                setUsers(Array.isArray(data) ? data : []);
            } catch (requestError) {
                setError(requestError.message || "Could not load customers.");
            } finally {
                setLoading(false);
            }
        };
        loadUsers();
    }, [user]);

    const filteredUsers = users.filter(account =>
        `${account.name} ${account.email} ${account.role}`.toLowerCase().includes(query.trim().toLowerCase())
    );

    return (
        <main className="admin-page">
            <header className="admin-page-heading">
                <div>
                    <span className="admin-eyebrow">CUSTOMER DIRECTORY</span>
                    <h1>Customers</h1>
                    <p>View customer accounts and administrator roles.</p>
                </div>
                <span className="admin-result-count">{users.length} accounts</span>
            </header>

            <section className="admin-toolbar">
                <label className="admin-search">
                    <span className="admin-sr-only">Search accounts</span>
                    <input type="search" value={query} onChange={event => setQuery(event.target.value)} placeholder="Search name or email" />
                </label>
                <span className="admin-result-count">Showing {filteredUsers.length}</span>
            </section>

            {error && <p className="admin-error" role="alert">{error}</p>}
            {loading ? (
                <p className="admin-feedback">Loading customers…</p>
            ) : filteredUsers.length === 0 ? (
                <section className="admin-empty-state">
                    <h2>{query ? "No matching accounts" : "No accounts found"}</h2>
                    <p>{query ? "Try a different search." : "Registered customer accounts will appear here."}</p>
                </section>
            ) : (
                <div className="admin-table-wrap">
                    <table className="admin-table">
                        <thead>
                            <tr>
                                <th scope="col">Account</th>
                                <th scope="col">Role</th>
                                <th scope="col">Joined</th>
                            </tr>
                        </thead>
                        <tbody>
                            {filteredUsers.map(account => (
                                <tr key={account._id}>
                                    <td>
                                        <div className="admin-customer-cell">
                                            <span className="admin-customer-avatar" aria-hidden="true">
                                                {(account.name || account.email || "U").slice(0, 1).toUpperCase()}
                                            </span>
                                            <span>
                                                {account.name}
                                                <span className="admin-muted">{account.email}</span>
                                            </span>
                                        </div>
                                    </td>
                                    <td>
                                        <span className={`admin-role-badge ${account.role === "admin" ? "admin" : "customer"}`}>
                                            {account.role}
                                        </span>
                                    </td>
                                    <td>{account.createdAt ? new Date(account.createdAt).toLocaleDateString("en-IN") : "—"}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            )}
        </main>
    );
};

export default AdminUsers;
