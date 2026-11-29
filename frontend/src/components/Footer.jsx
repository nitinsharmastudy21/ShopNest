import { Link } from 'react-router-dom';
import '../styles/footer.css';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-inner">
        <div className="footer-brand">
          <div className="footer-brand-title">
            <img src="/ShopNest Logo.png" alt="" />
            <span>ShopNest</span>
          </div>
          <p>Thoughtfully selected products, delivered with care.</p>
        </div>

        <div className="footer-column">
          <h2>Explore</h2>
          <Link to="/">Home</Link>
          <Link to="/shop">Shop</Link>
          <Link to="/cart">Shopping cart</Link>
        </div>

        <div className="footer-column">
          <h2>Company</h2>
          <Link to="/about">About us</Link>
          <Link to="/disclaimer">Disclaimer</Link>
          <Link to="/return-policy">Return policy</Link>
        </div>
      </div>

      <div className="footer-bottom">
        <p>&copy; {new Date().getFullYear()} ShopNest. All rights reserved.</p>
        <div>
          <Link to="/disclaimer">Disclaimer</Link>
          <Link to="/return-policy">Returns</Link>
        </div>
      </div>
    </footer>
  )
}
