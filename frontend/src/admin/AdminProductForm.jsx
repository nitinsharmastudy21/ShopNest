import React, { useContext, useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";
import { API_BASE_URL } from "../api";
import "../styles/admin.css";

const emptyProduct = {
    name: "",
    description: "",
    price: "",
    category: "",
    stock: "",
    imageUrl: ""
};

const AdminProductForm = ({ editing = false }) => {
    const { id } = useParams();
    const { user } = useContext(AuthContext);
    const navigate = useNavigate();
    const [form, setForm] = useState(emptyProduct);
    const [loading, setLoading] = useState(editing);
    const [saving, setSaving] = useState(false);
    const [error, setError] = useState("");

    useEffect(() => {
        if (!editing || !id) return;
        const loadProduct = async () => {
            setLoading(true);
            setError("");
            try {
                const response = await fetch(`${API_BASE_URL}/api/products/${id}`);
                const data = await response.json();
                if (!response.ok) throw new Error(data.message || "Could not load product.");
                setForm({
                    name: data.name || "",
                    description: data.description || "",
                    price: data.price ?? "",
                    category: data.category || "",
                    stock: data.stock ?? "",
                    imageUrl: data.imageUrl || ""
                });
            } catch (requestError) {
                setError(requestError.message || "Could not load product.");
            } finally {
                setLoading(false);
            }
        };
        loadProduct();
    }, [editing, id]);

    const handleChange = (event) => {
        const { name, value } = event.target;
        setForm(current => ({ ...current, [name]: value }));
    };

    const handleSubmit = async (event) => {
        event.preventDefault();
        setSaving(true);
        setError("");
        try {
            const response = await fetch(
                `${API_BASE_URL}/api/products${editing ? `/${id}` : ""}`,
                {
                    method: editing ? "PUT" : "POST",
                    headers: {
                        "Content-Type": "application/json",
                        Authorization: `Bearer ${user.token}`
                    },
                    body: JSON.stringify({
                        ...form,
                        price: Number(form.price),
                        stock: Number(form.stock)
                    })
                }
            );
            const data = await response.json();
            if (!response.ok) throw new Error(data.message || "Could not save product.");
            navigate("/admin/products");
        } catch (requestError) {
            setError(requestError.message || "Could not save product.");
        } finally {
            setSaving(false);
        }
    };

    if (loading) {
        return <main className="admin-page"><p className="admin-feedback">Loading product…</p></main>;
    }

    return (
        <main className="admin-page">
            <header className="admin-page-heading">
                <div>
                    <span className="admin-eyebrow">CATALOG</span>
                    <h1>{editing ? "Edit product" : "Add a product"}</h1>
                    <p>{editing ? "Update product information and inventory." : "Add a product to your ShopNest catalog."}</p>
                </div>
                <Link className="admin-secondary-button" to="/admin/products">Back to products</Link>
            </header>

            {error && <p className="admin-error" role="alert">{error}</p>}

            <form className="admin-form-card" onSubmit={handleSubmit}>
                <div className="admin-form-grid">
                    <label className="admin-field admin-field-wide">
                        <span>Product name</span>
                        <input name="name" value={form.name} onChange={handleChange} maxLength={120} required />
                    </label>
                    <label className="admin-field">
                        <span>Category</span>
                        <input name="category" value={form.category} onChange={handleChange} maxLength={60} required />
                    </label>
                    <label className="admin-field">
                        <span>Price (₹)</span>
                        <input name="price" type="number" min="0.01" step="0.01" value={form.price} onChange={handleChange} required />
                    </label>
                    <label className="admin-field">
                        <span>Stock quantity</span>
                        <input name="stock" type="number" min="0" step="1" value={form.stock} onChange={handleChange} required />
                    </label>
                    <label className="admin-field admin-field-wide">
                        <span>Image URL</span>
                        <input name="imageUrl" type="url" value={form.imageUrl} onChange={handleChange} placeholder="https://example.com/product.jpg" required />
                    </label>
                    <label className="admin-field admin-field-wide">
                        <span>Description</span>
                        <textarea name="description" rows="5" value={form.description} onChange={handleChange} maxLength={2000} required />
                    </label>
                </div>

                {form.imageUrl && (
                    <div className="admin-image-preview">
                        <img src={form.imageUrl} alt="Product preview" />
                        <span>Image preview</span>
                    </div>
                )}

                <div className="admin-form-actions">
                    <button className="admin-primary-button" type="submit" disabled={saving}>
                        {saving ? "Saving…" : editing ? "Save changes" : "Create product"}
                    </button>
                    <Link className="admin-secondary-button" to="/admin/products">Cancel</Link>
                </div>
            </form>
        </main>
    );
};

export default AdminProductForm;
