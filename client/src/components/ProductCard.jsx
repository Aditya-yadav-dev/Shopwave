import { Link } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { addToCart } from '../redux/slices/cartSlice';
import toast from 'react-hot-toast';

const ProductCard = ({ product }) => {
  const dispatch = useDispatch();
  const image = product.images?.[0]?.url || 'https://via.placeholder.com/400x400?text=No+Image';

  const handleAddToCart = (e) => {
    e.preventDefault();
    if (product.stock < 1) {
      toast.error('Out of stock');
      return;
    }
    dispatch(
      addToCart({
        product: product._id,
        name: product.name,
        image,
        price: product.discountPrice || product.price,
        qty: 1,
        stock: product.stock,
      })
    );
    toast.success('Added to cart');
  };

  const hasDiscount = product.discountPrice && product.discountPrice < product.price;

  return (
    <Link
      to={`/products/${product._id}`}
      className="group bg-white rounded-2xl border border-brand-100 overflow-hidden hover:shadow-lg hover:-translate-y-1 transition-all duration-200"
    >
      <div className="relative aspect-square overflow-hidden bg-brand-50">
        <img
          src={image}
          alt={product.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
        />
        {hasDiscount && (
          <span className="absolute top-3 left-3 bg-accent-500 text-white text-xs font-bold px-2 py-1 rounded-full">
            SALE
          </span>
        )}
        {product.stock < 1 && (
          <div className="absolute inset-0 bg-white/70 flex items-center justify-center">
            <span className="text-brand-900 font-semibold text-sm">Out of Stock</span>
          </div>
        )}
      </div>

      <div className="p-4">
        <p className="text-xs text-brand-500 font-medium uppercase tracking-wide mb-1">
          {product.category}
        </p>
        <h3 className="font-medium text-brand-900 line-clamp-1 mb-2">{product.name}</h3>

        <div className="flex items-center justify-between">
          <div className="flex items-baseline gap-2">
            <span className="font-display font-bold text-brand-900">
              ₹{(product.discountPrice || product.price).toLocaleString()}
            </span>
            {hasDiscount && (
              <span className="text-xs text-brand-400 line-through">
                ₹{product.price.toLocaleString()}
              </span>
            )}
          </div>

          <button
            onClick={handleAddToCart}
            className="w-8 h-8 rounded-full bg-brand-900 text-white flex items-center justify-center hover:bg-accent-500 transition"
            aria-label="Add to cart"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <line x1="12" y1="5" x2="12" y2="19" /><line x1="5" y1="12" x2="19" y2="12" />
            </svg>
          </button>
        </div>
      </div>
    </Link>
  );
};

export default ProductCard;