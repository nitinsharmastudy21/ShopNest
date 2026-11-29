import React, { useState, useContext } from "react";
import { useSelector, useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { clearCart } from "../redux/cartSlice";
import { AuthContext } from "../context/AuthContext";
import { API_BASE_URL } from "../api";

const Checkout = () => {
    const { user } = useContext(AuthContext);
    const cartItems = useSelector((state) => state.cart.cartItems || []);
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const [address, setAddress] = useState({
        fullName: user?.name || "",
        street: "",
        city: "",
        postalCode: "",
        country: ""
    });
    const [submitting, setSubmitting] = useState(false);
    const totalPrice = cartItems.reduce((acc, item) => acc + Number(item.price) * Number(item.qty || 1), 0);

    const handleSubmit = async (event) => {
        event.preventDefault();
        if (!user) {
            navigate("/login");
            return;
        }
        if (cartItems.length === 0) {
            alert("Your cart is empty.");
            return;
        }

        setSubmitting(true);
        try {
            const response = await fetch(`${API_BASE_URL}/api/orders`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    Authorization: `Bearer ${user.token}`
                },
                body: JSON.stringify({
                    items: cartItems.map(item => ({
                        productId: item.productId,
                        qty: item.qty || 1,
                        price: item.price
                    })),
                    totalAmount: totalPrice,
                    address
                })
            });
            const data = await response.json();
            if (!response.ok) throw new Error(data.message || "Order failed");
            dispatch(clearCart());
            navigate("/order-success");
        } catch (error) {
            alert(error.message);
        } finally {
            setSubmitting(false);
        }
    };

    const updateAddress = (event) => {
        setAddress({ ...address, [event.target.name]: event.target.value });
    };

    return (
        <main className="auth-container">
            <form className="auth-form" onSubmit={handleSubmit}>
                <h2>Delivery Details</h2>
                <p className="checkout-note">Demo checkout: no payment will be charged.</p>
                {["fullName", "street", "city", "postalCode", "country"].map((field) => (
                    <div className="form-group" key={field}>
                        <label htmlFor={field}>{field === "postalCode" ? "Postal Code" : field[0].toUpperCase() + field.slice(1)}</label>
                        <input id={field} name={field} value={address[field]} onChange={updateAddress} required />
                    </div>
                ))}
                <p><strong>Total: ₹{totalPrice.toFixed(2)}</strong></p>
                <button type="submit" disabled={submitting}>{submitting ? "Placing order..." : "Place order"}</button>
            </form>
        </main>
    );
};

export default Checkout;
