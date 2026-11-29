import React from 'react'
import { Link } from 'react-router-dom'
import '../styles/product.css' // Import the CSS file for styling

const ProductCard = ({ product }) => {
  return (
    <div className="product-card">
        <img src={product.imageUrl} alt={product.name} className="product-image" />
        <div className='product-info'>
            <h3 className="product-name">{product.name}</h3>
            <p className="product-price">₹{Number(product.price).toLocaleString('en-IN', { minimumFractionDigits: 2 })}</p>
            <Link to={`/products/${product._id || product.id}`} className="view-details-button">View Details</Link>
        </div>
    </div>
  )
}

export default ProductCard;