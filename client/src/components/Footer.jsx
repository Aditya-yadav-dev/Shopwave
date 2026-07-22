import { Link } from 'react-router-dom';
import { useSelector } from 'react-redux';
const Footer = () => {
  const {user} = useSelector((state) => state.auth);
  return (
    <footer className="bg-brand-900 text-white mt-20">
      <div className="max-w-7xl mx-auto px-5 py-12 grid grid-cols-1 md:grid-cols-5 gap-8">
        <div>
          <p className="font-display text-xl font-bold mb-3">
          Shop<span className="text-accent-400">Wave</span>
        </p>
        <p className="text-sm text-brand-100 leading-relaxed">
          Quality products, delivered fast. Built with the MERN stack by Aditya Yadav.
        </p>
      </div>

      <div>
        <p className="font-semibold mb-3 text-sm uppercase tracking-wide text-brand-100">Shop</p>
        <ul className="space-y-2 text-sm text-brand-100">
          <li><Link to="/products" className="hover:text-accent-400">All Products</Link></li>
          <li><Link to="/products?category=footwear" className="hover:text-accent-400">Footwear</Link></li>
          <li><Link to="/products?category=apparel" className="hover:text-accent-400">Apparel</Link></li>
        </ul>
      </div>

      <div>
        <p className="font-semibold mb-3 text-sm uppercase tracking-wide text-brand-100">Account</p>
        <ul className="space-y-2 text-sm text-brand-100">
          { !user && (
            <>
              <li><Link to="/login" className="hover:text-accent-400">Sign In</Link></li>
              <li><Link to="/register" className="hover:text-accent-400">Create Account</Link></li>
            </>
          )}
          { user && (
            <li><Link to="/orders" className="hover:text-accent-400">Track Orders</Link></li>
          )}
        </ul>
      </div>

      <div>
        <p className="font-semibold mb-3 text-sm uppercase tracking-wide text-brand-100">Contact Us</p>
        <p className="text-sm text-brand-100">Have questions? Reach out to our support team.</p>
        <p className="text-sm text-brand-100 mt-2">Email: <a href="mailto:support@shopwave.com" className="hover:text-accent-400">aditya828326@gmail.com</a></p>  
        <p className="text-sm text-brand-100">Phone: <a href="tel:+918874828326" className="hover:text-accent-400">+ (91) 8874828326</a></p>
      </div>
      <div>
        <p className="font-semibold mb-3 text-sm uppercase tracking-wide text-brand-100">Built With</p>
        <p className="text-sm text-brand-100">React · Node.js · MongoDB · Razorpay</p>
      </div>
    </div>
    <div className="border-t border-brand-700 py-4 text-center text-xs text-brand-100">
      © {new Date().getFullYear()} ShopWave. A MERN stack portfolio project.
    </div>
  </footer>
)};

export default Footer;