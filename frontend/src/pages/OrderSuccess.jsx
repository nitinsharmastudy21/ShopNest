import React from "react";
import { Link } from "react-router-dom";

const OrderSuccess = () => (
    <main style={{ textAlign: "center", padding: "80px 20px" }}>
        <h1>Order placed successfully</h1>
        <p>Thank you for shopping with ShopNest.</p>
        <Link to="/">Continue shopping</Link>
    </main>
);

export default OrderSuccess;