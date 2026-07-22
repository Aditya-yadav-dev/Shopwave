import { useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { useState } from 'react';
import { logoutUser } from '../redux/slices/authSlice';
import toast from 'react-hot-toast';

const Navbar = () => {
  const { user } = useSelector((state) => state.auth);
  const { items } = useSelector((state) => state.cart);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);
  const [show, setShow] = useState(false);
  // useEffect(() => {
  //    console.log("user in navbar is:",user);
  //    console.log("user in navbar is:", items);
  // }, [])
  

  const cartCount = items?.reduce((sum, item) => sum + item.qty, 0);

  const handleLogout = async () => {
    await dispatch(logoutUser());
    toast.success('Logged out');
    navigate('/');
  };

  return (
    <header className="sticky top-0 z-50 bg-cream/90 backdrop-blur-md border-b border-brand-100">
      <div className="max-w-7xl mx-auto px-5 h-16 flex items-center justify-between">
        {/* Logo */}
        <Link to="/" className="font-display text-xl font-bold text-brand-900 tracking-tight">
          Shop<span className="text-accent-500">Wave</span>
        </Link>

        {/* Desktop links */}
        <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-brand-900">
          <Link to="/products" className="hover:text-accent-500 transition">All Products</Link>
          <Link to="/products?category=footwear" className="hover:text-accent-500 transition">Footwear</Link>
          <Link to="/products?category=apparel" className="hover:text-accent-500 transition">Apparel</Link>
        </nav>

        {/* Right actions */}
        <div className="flex items-center gap-4">
          <Link to="/cart" className="relative text-brand-900 hover:text-accent-500 transition">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="9" cy="21" r="1" /><circle cx="20" cy="21" r="1" />
              <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" />
            </svg>
            {cartCount > 0 && (
              <span className="absolute -top-2 -right-2 bg-accent-500 text-white text-[10px] font-bold rounded-full w-4 h-4 flex items-center justify-center">
                {cartCount}
              </span>
            )}
          </Link>

          {user ? (
            <div className="relative group">
              <button className="flex items-center gap-2 text-sm font-medium text-brand-900">
                <span onClick={()=>(setShow(!show))} className="w-8 h-8 rounded-full cursor-pointer bg-brand-500 text-white flex items-center justify-center text-xs font-bold">
                  {user?.name.charAt(0).toUpperCase()}
                </span>
              </button>
              <div className={`absolute right-0 mt-2 w-44 bg-white rounded-xl shadow-lg border invisible opacity-0 md:group-hover:visible md:group-hover:opacity-100 max-md:${show ? 'visible opacity-100' : ''} border-brand-100 py-2 transition`}>
                <Link to="/profile" className="block px-4 py-2 text-sm text-brand-900 hover:bg-brand-50">My Profile</Link>
              { user?.role === 'customer' && (
                <Link to="/orders" className="block px-4 py-2 text-sm text-brand-900 hover:bg-brand-50">My Orders</Link>
              )}
                {user?.role === 'admin' && (
                  <Link to="/admin/dashboard" className="block px-4 py-2 text-sm text-brand-900 hover:bg-brand-50">Admin Panel</Link>
                )}
                <button onClick={handleLogout} className="block w-full text-left px-4 py-2 text-sm text-accent-600 hover:bg-accent-50">
                  Logout
                </button>
              </div> 
            </div>
          ) : (
            <Link
              to="/login"
              className="text-sm font-semibold bg-brand-500 text-white px-4 py-2 rounded-full hover:bg-brand-600 transition"
            >
              Sign In
            </Link>
          )}

          {/* Mobile menu button */}
          <button className="md:hidden" onClick={() => setMenuOpen(!menuOpen)}>
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <line x1="3" y1="12" x2="21" y2="12" /><line x1="3" y1="6" x2="21" y2="6" /><line x1="3" y1="18" x2="21" y2="18" />
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile dropdown */}
      {menuOpen && (
        <div className="md:hidden flex flex-col gap-3 px-5 pb-4 text-sm font-medium text-brand-900">
          <Link to="/products" onClick={() => setMenuOpen(false)}>All Products</Link>
          <Link to="/products?category=footwear" onClick={() => setMenuOpen(false)}>Footwear</Link>
          <Link to="/products?category=apparel" onClick={() => setMenuOpen(false)}>Apparel</Link>
        </div>
      )}
    </header>
  );
};

export default Navbar;