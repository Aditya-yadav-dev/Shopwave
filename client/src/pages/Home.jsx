import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { fetchProducts } from '../redux/slices/productSlice';
import ProductCard from '../components/ProductCard';

const Home = () => {
  const dispatch = useDispatch();
  const { products, loading } = useSelector((state) => state.products);

  useEffect(() => {
    dispatch(fetchProducts({ page: 1 }));
  }, [dispatch]);

  return (
    <div>
      {/* Hero */}
      <section className="relative bg-brand-900 overflow-hidden">
        <div className="max-w-7xl mx-auto px-5 py-20 md:py-28 grid md:grid-cols-2 gap-10 items-center relative z-10">
          <div>
            <p className="text-accent-400 font-semibold text-sm uppercase tracking-widest mb-4">
              New Season Arrivals
            </p>
            <h1 className="font-display text-4xl md:text-5xl font-bold text-white leading-tight mb-6">
              Shop the wave of <span className="text-accent-400">everyday essentials</span>
            </h1>
            <p className="text-brand-100 text-lg mb-8 max-w-md">
              Quality products, fair prices, delivered to your door. Built for people who
              just want things to work.
            </p>
            <div className="flex gap-4">
              <Link
                to="/products"
                className="bg-accent-500 text-white font-semibold px-6 py-3 rounded-full hover:bg-accent-600 transition"
              >
                Shop Now
              </Link>
              <Link
                to="/products?category=footwear"
                className="border border-white/30 text-white font-semibold px-6 py-3 rounded-full hover:bg-white/10 transition"
              >
                Browse Footwear
              </Link>
            </div>
          </div>

          <div className="hidden md:block">
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-brand-700 rounded-2xl aspect-square flex items-center justify-center">
                <span className="text-6xl">👟</span>
              </div>
              <div className="bg-accent-500 rounded-2xl aspect-square flex items-center justify-center mt-8">
                <span className="text-6xl">👜</span>
              </div>
            </div>
          </div>
        </div>

        {/* Decorative wave shape */}
        <svg
          className="absolute bottom-0 left-0 w-full"
          viewBox="0 0 1440 80"
          fill="none"
          preserveAspectRatio="none"
        >
          <path d="M0 40 Q 360 0 720 40 T 1440 40 V80 H0 Z" fill="#faf8f5" />
        </svg>
      </section>

      {/* Trust badges */}
      <section className="max-w-7xl mx-auto px-5 py-10 grid grid-cols-2 md:grid-cols-4 gap-6">
        {[
          { icon: '🚚', label: 'Free shipping over ₹1000' },
          { icon: '🔒', label: 'Secure Razorpay payments' },
          { icon: '↩️', label: '7-day easy returns' },
          { icon: '💬', label: '24/7 customer support' },
        ].map((badge) => (
          <div key={badge.label} className="flex items-center gap-3">
            <span className="text-2xl">{badge.icon}</span>
            <span className="text-sm font-medium text-brand-700">{badge.label}</span>
          </div>
        ))}
      </section>

      {/* Featured products */}
      <section className="max-w-7xl mx-auto px-5 py-12">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="font-display text-2xl md:text-3xl font-bold text-brand-900">
              Featured Products
            </h2>
            <p className="text-brand-700 text-sm mt-1">Handpicked items just for you</p>
          </div>
          <Link to="/products" className="text-accent-500 font-semibold text-sm hover:underline">
            View All →
          </Link>
        </div>

        {loading ? (
          <div className="grid grid-cols-2 md:grid-cols-4 gap-5">
            {[...Array(8)].map((_, i) => (
              <div key={i} className="aspect-square bg-brand-50 rounded-2xl animate-pulse" />
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-4 gap-5">
            {products.slice(0, 8).map((product) => (
              <ProductCard key={product._id} product={product} />
            ))}
          </div>
        )}

        {!loading && products.length === 0 && (
          <div className="text-center py-16">
            <p className="text-brand-700">No products yet. Check back soon!</p>
          </div>
        )}
      </section>
    </div>
  );
};

export default Home;