
import { Link, NavLink, useNavigate } from "react-router-dom";
import { useContext, useEffect, useState } from "react";
import { useSelector } from "react-redux";
import { AuthContext } from "../context/AuthContext";
import "../styles/navbar.css";

const Navbar = () => {
    const {user, logout} = useContext(AuthContext);
    const navigate = useNavigate();
    const [menuOpen, setMenuOpen] = useState(false);
    const cartItems = useSelector((state) => state.cart.cartItems || []);
    const cartCount = cartItems.reduce((count, item) => count + (item.qty || 1), 0);

    useEffect(() => {
        const closeOnEscape = (event) => {
            if (event.key === "Escape") setMenuOpen(false);
        };
        window.addEventListener("keydown", closeOnEscape);
        return () => window.removeEventListener("keydown", closeOnEscape);
    }, []);

    const handleLogout = () => {
        logout();
        setMenuOpen(false);
        navigate("/login");
    };

    const closeMenu = () => setMenuOpen(false);

    return (
        <nav className="navbar">
            <div className="navbar-inner">
                <Link className="navbar-brand" to="/" onClick={closeMenu} aria-label="ShopNest home">
                    <img src="/ShopNest Logo.png" alt="" />
                    <span>ShopNest</span>
                </Link>

                <button
                    className={`navbar-menu-button ${menuOpen ? "is-open" : ""}`}
                    type="button"
                    aria-label="Toggle navigation"
                    aria-expanded={menuOpen}
                    onClick={() => setMenuOpen((open) => !open)}
                >
                    <span />
                    <span />
                    <span />
                </button>

                <div className={`navbar-links ${menuOpen ? "is-open" : ""}`}>
                    <NavLink to="/" end onClick={closeMenu}>Home</NavLink>
                    <NavLink to="/shop" onClick={closeMenu}>Shop</NavLink>
                    <NavLink to="/cart" className="navbar-cart-link" onClick={closeMenu}>
                        Cart
                        {cartCount > 0 && <span className="navbar-cart-count">{cartCount}</span>}
                    </NavLink>

                    {user ? (
                        <>
                            <NavLink to="/profile" onClick={closeMenu}>Profile</NavLink>
                            <button className="navbar-auth-button" type="button" onClick={handleLogout}>
                                Logout
                            </button>
                        </>
                    ) : (
                        <Link className="navbar-auth-button" to="/login" onClick={closeMenu}>
                            Customer Login
                        </Link>
                    )}
                </div>
            </div>
        </nav>
    );
}

export default Navbar;