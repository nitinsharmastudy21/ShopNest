
import React, { useState, useEffect } from 'react';
import ProductCard from '../components/ProductCard';
import { API_BASE_URL } from "../api";
import '../styles/home.css';

const Home = () => {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchProducts = async () => {
            try {
                const response = await fetch(
                    `${API_BASE_URL}/api/products`
                );

                if (!response.ok) {
                    throw new Error('Failed to fetch products');
                }

                const data = await response.json();
                setProducts(data);

            } catch (error) {
                console.error('Error fetching products:', error);
            } finally {
                setLoading(false);
            }
        };

        fetchProducts();
    }, []);

    return (
        <div className="home-container">
            {/* Hero Section */}
            <div className="hero-banner">
                <h1>Welcome to ShopNest</h1>
                <p>Your one-stop shop for all your needs!</p>
            </div>

            {/* Products Section */}
            <div className="products-section">
                <h2>Featured Products</h2>

                {loading ? (
                    <p>Loading products...</p>
                ) : products.length > 0 ? (
                    <div className="products-grid">
                        {products.map((product) => (
                            <ProductCard key={product._id || product.id} product={product} />
                        ))}
                    </div>
                ) : (
                    <p>No products available.</p>
                )}
            </div>

        </div>
    );
};

export default Home;
