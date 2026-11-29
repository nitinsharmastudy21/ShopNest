import { Link } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { removeFromCart, updateCartQuantity } from '../redux/cartSlice';
import '../styles/cart.css';

const Cart = () => {
    const items = useSelector((state) => state.cart.cartItems);
    const dispatch = useDispatch();
    const subtotal = items.reduce(
        (total, item) => total + Number(item.price) * Number(item.qty || 1),
        0
    );

    return (
        <main className="cart-page">
            <h1>Your Shopping Cart</h1>

            {items.length === 0 ? (
                <section className="cart-empty">
                    <p>Your cart is empty.</p>
                    <Link to="/" className="cart-continue-button">Continue shopping</Link>
                </section>
            ) : (
                <div className="cart-layout">
                    <ul className="cart-items">
                        {items.map((item) => (
                            <li className="cart-item" key={item.productId}>
                                <img src={item.imageUrl} alt={item.name} />
                                <div className="cart-item-details">
                                    <h2><Link to={`/products/${item.productId}`}>{item.name}</Link></h2>
                                    <p>₹{Number(item.price).toLocaleString('en-IN', { minimumFractionDigits: 2 })} each</p>
                                </div>
                                <div className="quantity-control cart-quantity-control" aria-label={`Quantity for ${item.name}`}>
                                    <button
                                        type="button"
                                        aria-label={`Decrease ${item.name} quantity`}
                                        disabled={(item.qty || 1) <= 1}
                                        onClick={() => dispatch(updateCartQuantity({
                                            productId: item.productId,
                                            qty: (item.qty || 1) - 1
                                        }))}
                                    >−</button>
                                    <output aria-live="polite">{item.qty || 1}</output>
                                    <button
                                        type="button"
                                        aria-label={`Increase ${item.name} quantity`}
                                        disabled={(item.qty || 1) >= (item.stock || 99)}
                                        onClick={() => dispatch(updateCartQuantity({
                                            productId: item.productId,
                                            qty: (item.qty || 1) + 1
                                        }))}
                                    >+</button>
                                </div>
                                <strong className="cart-item-total">
                                    ₹{(Number(item.price) * Number(item.qty || 1)).toLocaleString('en-IN', { minimumFractionDigits: 2 })}
                                </strong>
                                <button
                                    type="button"
                                    className="cart-remove-button"
                                    onClick={() => dispatch(removeFromCart(item.productId))}
                                    aria-label={`Remove ${item.name} from cart`}
                                >
                                    Remove
                                </button>
                            </li>
                        ))}
                    </ul>

                    <aside className="cart-summary">
                        <h2>Order summary</h2>
                        <p>
                            <span>Subtotal</span>
                            <strong>₹{subtotal.toFixed(2)}</strong>
                        </p>
                        {items.length > 0 && (
                            <Link to="/checkout" className="cart-continue-button">Proceed to checkout</Link>
                        )}
                    </aside>
                </div>
            )}
        </main>
    );
};

export default Cart;