import React, { useContext, useState } from "react";
import { Link, Navigate, useNavigate } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";
import { API_BASE_URL } from "../api";
import "../styles/auth.css";
import "../styles/admin-login.css";

const AdminLogin = () => {
    const { user, login } = useContext(AuthContext);
    const navigate = useNavigate();
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [name, setName] = useState("");
    const [inviteCode, setInviteCode] = useState("");
    const [mode, setMode] = useState("login");
    const [error, setError] = useState("");
    const [submitting, setSubmitting] = useState(false);

    if (user?.role === "admin") {
        return <Navigate to="/admin" replace />;
    }

    const handleSubmit = async (event) => {
        event.preventDefault();
        setError("");
        setSubmitting(true);

        try {
            const isSignup = mode === "signup";
            const response = await fetch(
                `${API_BASE_URL}/api/auth/${isSignup ? "admin-register" : "login"}`,
                {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(
                    isSignup
                        ? { name, email, password, inviteCode }
                        : { email, password }
                )
                }
            );
            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.message || "Unable to sign in.");
            }
            if (data.role !== "admin") {
                throw new Error("This account does not have administrator access.");
            }

            login(data);
            navigate("/admin", { replace: true });
        } catch (requestError) {
            setError(requestError.message || "Unable to sign in. Please try again.");
        } finally {
            setSubmitting(false);
        }
    };

    return (
        <main className="admin-login-page">
            <section className="admin-login-panel">
                <div className="admin-login-brand">
                    <span className="admin-login-mark" aria-hidden="true">S</span>
                    <span>ShopNest <small>ADMIN</small></span>
                </div>
                <span className="admin-login-eyebrow">ADMINISTRATION</span>
                <h1>{mode === "login" ? "Admin login" : "Create admin account"}</h1>
                <p className="admin-login-intro">
                    {mode === "login"
                        ? "Log in with your administrator account to manage your store."
                        : "Create an administrator account with your server-provided invite code."}
                </p>

                <div className="admin-login-tabs" role="tablist" aria-label="Admin account">
                    <button
                        type="button"
                        role="tab"
                        aria-selected={mode === "login"}
                        className={mode === "login" ? "is-active" : ""}
                        disabled={submitting}
                        onClick={() => { setMode("login"); setError(""); }}
                    >
                        Login
                    </button>
                    <button
                        type="button"
                        role="tab"
                        aria-selected={mode === "signup"}
                        className={mode === "signup" ? "is-active" : ""}
                        disabled={submitting}
                        onClick={() => { setMode("signup"); setError(""); }}
                    >
                        Sign up
                    </button>
                </div>

                {error && <p className="admin-login-error" role="alert">{error}</p>}

                <form className="admin-login-form" onSubmit={handleSubmit}>
                    {mode === "signup" && (
                        <>
                            <label htmlFor="admin-name">Full name</label>
                            <input
                                id="admin-name"
                                type="text"
                                autoComplete="name"
                                value={name}
                                onChange={(event) => setName(event.target.value)}
                                maxLength={80}
                                required
                            />
                        </>
                    )}
                    <label htmlFor="admin-email">Email address</label>
                    <input
                        id="admin-email"
                        type="email"
                        autoComplete="username"
                        value={email}
                        onChange={(event) => setEmail(event.target.value)}
                        placeholder="admin@example.com"
                        required
                    />

                    <label htmlFor="admin-password">Password</label>
                    <input
                        id="admin-password"
                        type="password"
                        autoComplete={mode === "signup" ? "new-password" : "current-password"}
                        value={password}
                        onChange={(event) => setPassword(event.target.value)}
                        placeholder="Enter your password"
                        minLength={mode === "signup" ? 8 : undefined}
                        required
                    />
                    {mode === "signup" && (
                        <>
                            <label htmlFor="admin-invite-code">Admin invite code</label>
                            <input
                                id="admin-invite-code"
                                type="password"
                                autoComplete="off"
                                value={inviteCode}
                                onChange={(event) => setInviteCode(event.target.value)}
                                required
                            />
                        </>
                    )}

                    <button type="submit" disabled={submitting}>
                        {submitting
                            ? (mode === "login" ? "Logging in…" : "Creating account…")
                            : (mode === "login" ? "Login to admin" : "Create admin account")}
                    </button>
                </form>

                <Link className="admin-login-back-link" to="/login">
                    Back to customer login
                </Link>
            </section>
            <aside className="admin-login-aside">
                <div>
                    <span>SHOPNEST CONTROL CENTER</span>
                    <h2>Your store,<br />all in one place.</h2>
                    <p>Manage products, customers, and orders from your secure dashboard.</p>
                </div>
                <Link to="/">Return to ShopNest</Link>
            </aside>
        </main>
    );
};

export default AdminLogin;
