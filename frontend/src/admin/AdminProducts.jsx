import React, { useCallback, useContext, useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";
import { API_BASE_URL } from "../api";
import "../styles/admin.css";

const AdminProducts = () => {
    const { user } = useContext(AuthContext);
    const [products, setProducts] = useState([]);
    const [query, setQuery] = useState("");
    const [loading, setLoading] = useState(true);
    const [busyId, setBusyId] = useState("");
    const [error, setError] = useState("");

    const loadProducts = useCallback(async () => {
        setLoading(true);
        setError("");
        try {
            const response = await fetch(`${API_BASE_URL}/api/products`);
            const data = await response.json();
            if (!response.ok) throw new Error(data.message || "Could not load products.");
            setProducts(Array.isArray(data) ? data : []);
        } catch (requestError) {
            setError(requestError.message || "Could not load products.");
        } finally {
            setLoading(false);
        }
    }, []);

    useEffect(() => {
        loadProducts();
    }, [loadProducts]);

    const filteredProducts = useMemo(() => {
        const search = query.trim().toLowerCase();
        if (!search) return products;
        return products.filter(product =>
            [product.name, product.category].some(value =>
                String(value || "").toLowerCase().includes(search)
            )
        );
    }, [products, query]);

    const handleDelete = async (product) => {
        if (!window.confirm(`Delete "${product.name}"? This cannot be undone.`)) return;
        setBusyId(product._id);
        setError("");
        try {
            const response = await fetch(`${API_BASE_URL}/api/products/${product._id}`, {
                method: "DELETE",
                headers: { Authorization: `Bearer ${user.token}` }
            });
            const data = await response.json();
            if (!response.ok) throw new Error(data.message || "Could not delete product.");
            setProducts(current => current.filter(item => item._id !== product._id));
        } catch (requestError) {
            setError(requestError.message || "Could not delete product.");
        } finally {
            setBusyId("");
        }
    };

    return (
        <main className="admin-page">
            <header className="admin-page-heading">
                <div>
                    <span className="admin-eyebrow">CATALOG MANAGEMENT</span>
                    <h1>Products</h1>
                    <p>Add, update, and remove products from your store.</p>
                </div>
                <Link className="admin-primary-button" to="/admin/products/add">＋ Add product</Link>
            </header>

            <section className="admin-toolbar">
                <label className="admin-search">
                    <span className="admin-sr-only">Search products</span>
                    <input
                        type="search"
                        value={query}
                        onChange={event => setQuery(event.target.value)}
                        placeholder="Search name or category"
                    />
                </label>
                <span className="admin-result-count">
                    {filteredProducts.length} of {products.length} products
                </span>
            </section>

            {error && <p className="admin-error" role="alert">{error}</p>}

            {loading ? (
                <p className="admin-feedback">Loading products…</p>
            ) : filteredProducts.length === 0 ? (
                <section className="admin-empty-state">
                    <h2>{query ? "No matching products" : "Your catalog is empty"}</h2>
                    <p>{query ? "Try another name or category." : "Create your first product to get started."}</p>
                    {!query && <Link className="admin-primary-button" to="/admin/products/add">Add your first product</Link>}
                </section>
            ) : (
                <div className="admin-table-wrap">
                    <table className="admin-table">
                        <thead>
                            <tr>
                                <th scope="col">Product</th>
                                <th scope="col">Category</th>
                                <th scope="col">Price</th>
                                <th scope="col">Stock</th>
                                <th scope="col"><span className="admin-sr-only">Actions</span></th>
                            </tr>
                        </thead>
                        <tbody>
                            {filteredProducts.map(product => (
                                <tr key={product._id}>
                                    <td>
                                        <div className="admin-product-cell">
                                            <img src={product.imageUrl} alt="" />
                                            <span>{product.name}</span>
                                        </div>
                                    </td>
                                    <td>{product.category}</td>
                                    <td>₹{Number(product.price).toLocaleString("en-IN", { minimumFractionDigits: 2 })}</td>
                                    <td>
                                        <span className={`admin-stock-badge ${product.stock > 0 ? "in-stock" : "out-stock"}`}>
                                            {product.stock > 0 ? `${product.stock} in stock` : "Out of stock"}
                                        </span>
                                    </td>
                                    <td>
                                        <div className="admin-row-actions">
                                            <Link className="admin-table-action" to={`/admin/products/edit/${product._id}`}>Edit</Link>
                                            <button
                                                className="admin-table-action delete"
                                                type="button"
                                                disabled={busyId === product._id}
                                                onClick={() => handleDelete(product)}
                                            >
                                                {busyId === product._id ? "Deleting…" : "Delete"}
                                            </button>
                                        </div>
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

export default AdminProducts;
