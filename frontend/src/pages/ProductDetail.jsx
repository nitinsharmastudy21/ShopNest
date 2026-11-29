
import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { addToCart } from '../redux/cartSlice';
import { API_BASE_URL } from "../api";
import '../styles/product.css';

const ProductDetail = () => {
    const { id } = useParams();

    const [product, setProduct] = useState(null);
    const [loading, setLoading] = useState(true);
    const [quantity, setQuantity] = useState(1);
    const [addedToCart, setAddedToCart] = useState(false);

    const dispatch = useDispatch();

    // Fetch Single Product
    useEffect(() => {
        setLoading(true);
        const fetchProduct = async () => {
            try {
                const response = await fetch(
                    `${API_BASE_URL}/api/products/${id}`
                );

                if (!response.ok) {
                    throw new Error('Product not found');
                }

                const data = await response.json();
                setProduct(data);
                setQuantity(1);
            }
            catch (error) {
                console.error('Error fetching product:', error);
                setProduct(null);
            }
            finally {
                setLoading(false);
            }
        };

        fetchProduct();
    }, [id]);

    // Add to Cart
    const handleAddToCart = () => {
        if (product && product.stock > 0) {
            dispatch(addToCart({
                productId: product._id,
                name: product.name,
                price: product.price,
                imageUrl: product.imageUrl,
                stock: product.stock,
                qty: quantity
            }));
            setAddedToCart(true);
            window.setTimeout(() => setAddedToCart(false), 2500);
        }
    };

    if (loading) {
        return <main className="product-state"><p>Loading product…</p></main>;
    }

    if (!product) {
        return (
            <main className="product-state">
                <h1>Product not found</h1>
                <p>This product may have been removed or the link is incorrect.</p>
                <Link to="/shop" className="product-back-link">Back to shop</Link>
            </main>
        );
    }

    const inStock = Number(product.stock) > 0;

    return (
        <main className="product-detail-page">
            <nav className="product-breadcrumb" aria-label="Breadcrumb">
                <Link to="/">Home</Link><span>/</span>
                <Link to="/shop">Shop</Link><span>/</span>
                <span>{product.category}</span><span>/</span>
                <span className="product-breadcrumb-current">{product.name}</span>
            </nav>

            <section className="product-detail-card">
                <div className="product-detail-image-wrap">
                    <img className="product-detail-image" src={product.imageUrl} alt={product.name} />
                </div>

                <div className="product-detail-info">
                    <span className="product-category">{product.category}</span>
                    <h1>{product.name}</h1>
                    <p className="product-detail-price">
                        ₹{Number(product.price).toLocaleString('en-IN', { minimumFractionDigits: 2 })}
                    </p>
                    <p className="product-description">{product.description}</p>

                    <p className={`product-stock ${inStock ? 'is-available' : 'is-unavailable'}`}>
                        <span aria-hidden="true">{inStock ? '●' : '●'}</span>
                        {inStock ? `${product.stock} in stock` : 'Currently out of stock'}
                    </p>

                    {inStock && (
                        <div className="product-purchase-row">
                            <div className="quantity-control" aria-label="Choose quantity">
                                <button
                                    type="button"
                                    aria-label="Decrease quantity"
                                    disabled={quantity <= 1}
                                    onClick={() => setQuantity(current => Math.max(1, current - 1))}
                                >−</button>
                                <output aria-live="polite">{quantity}</output>
                                <button
                                    type="button"
                                    aria-label="Increase quantity"
                                    disabled={quantity >= product.stock}
                                    onClick={() => setQuantity(current => Math.min(product.stock, current + 1))}
                                >+</button>
                            </div>
                            <button className="product-add-button" type="button" onClick={handleAddToCart}>
                                Add to cart
                            </button>
                        </div>
                    )}
                    {addedToCart && (
                        <p className="product-added-message" role="status">
                            Added {quantity} {quantity === 1 ? 'item' : 'items'} to your cart.
                            {' '}<Link to="/cart">View cart</Link>
                        </p>
                    )}
                </div>
            </section>
        </main>
    );
};

export default ProductDetail;
