import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { fetchProductById } from '../redux/slices/productSlice';
import { addToCart } from '../redux/slices/cartSlice';
import toast from 'react-hot-toast';

const ProductDetail = () => {
  const { id } = useParams();
  const dispatch = useDispatch();
  const { selectedProduct: product, loading } = useSelector((state) => state.products);
  const [activeImage, setActiveImage] = useState(0);
  const [qty, setQty] = useState(1);

  useEffect(() => {
    dispatch(fetchProductById(id));
    setActiveImage(0);
    setQty(1);
  }, [dispatch, id]);

  if (loading || !product) {
    return (
      <div className="max-w-7xl mx-auto px-5 py-16 grid md:grid-cols-2 gap-10">
        <div className="aspect-square bg-brand-50 rounded-2xl animate-pulse" />
        <div className="space-y-4">
          <div className="h-8 bg-brand-50 rounded animate-pulse w-3/4" />
          <div className="h-6 bg-brand-50 rounded animate-pulse w-1/4" />
          <div className="h-24 bg-brand-50 rounded animate-pulse" />
        </div>
      </div>
    );
  }

  const images = product.images?.length ? product.images : [{ url: 'https://via.placeholder.com/600x600?text=No+Image' }];
  const hasDiscount = product.discountPrice && product.discountPrice < product.price;

  const handleAddToCart = () => {
    if (product.stock < 1) {
      toast.error('Out of stock');
      return;
    }
    dispatch(
      addToCart({
        product: product._id,
        name: product.name,
        image: images[0].url,
        price: product.discountPrice || product.price,
        qty,
        stock: product.stock,
      })
    );
    toast.success('Added to cart');
  };

  return (
    <div className="max-w-7xl mx-auto px-5 py-10">
      <div className="grid md:grid-cols-2 gap-12">
        {/* Image gallery */}
        <div>
          <div className="aspect-square bg-brand-50 rounded-2xl overflow-hidden mb-4">
            <img src={images[activeImage].url} alt={product.name} className="w-full h-full object-cover" />
          </div>
          {images.length > 1 && (
            <div className="flex gap-3">
              {images.map((img, i) => (
                <button
                  key={i}
                  onClick={() => setActiveImage(i)}
                  className={`w-16 h-16 rounded-lg overflow-hidden border-2 transition ${
                    activeImage === i ? 'border-brand-500' : 'border-transparent'
                  }`}
                >
                  <img src={img.url} alt="" className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Details */}
        <div>
          <p className="text-accent-500 text-xs font-semibold uppercase tracking-widest mb-2">
            {product.category}
          </p>
          <h1 className="font-display text-3xl font-bold text-brand-900 mb-3">{product.name}</h1>

          {product.numReviews > 0 && (
            <div className="flex items-center gap-2 mb-4">
              <div className="flex text-accent-500">
                {[...Array(5)].map((_, i) => (
                  <span key={i}>{i < Math.round(product.ratings) ? '★' : '☆'}</span>
                ))}
              </div>
              <span className="text-sm text-brand-700">({product.numReviews} reviews)</span>
            </div>
          )}

          <div className="flex items-baseline gap-3 mb-6">
            <span className="font-display text-3xl font-bold text-brand-900">
              ₹{(product.discountPrice || product.price).toLocaleString()}
            </span>
            {hasDiscount && (
              <span className="text-lg text-brand-400 line-through">
                ₹{product.price.toLocaleString()}
              </span>
            )}
          </div>

          <p className="text-brand-700 leading-relaxed mb-6">{product.description}</p>

          <div className="flex items-center gap-3 mb-6 text-sm">
            <span className="font-medium text-brand-900">Brand:</span>
            <span className="text-brand-700">{product.brand}</span>
            <span className="mx-2 text-brand-300">|</span>
            <span className={`font-medium ${product.stock > 0 ? 'text-green-600' : 'text-accent-600'}`}>
              {product.stock > 0 ? `${product.stock} in stock` : 'Out of stock'}
            </span>
          </div>

          {product.stock > 0 && (
            <div className="flex items-center gap-4 mb-6">
              <span className="text-sm font-medium text-brand-900">Quantity</span>
              <div className="flex items-center border border-brand-100 rounded-full">
                <button
                  onClick={() => setQty((q) => Math.max(1, q - 1))}
                  className="w-9 h-9 flex items-center justify-center text-brand-700 hover:bg-brand-50 rounded-full"
                >
                  −
                </button>
                <span className="w-10 text-center font-medium">{qty}</span>
                <button
                  onClick={() => setQty((q) => Math.min(product.stock, q + 1))}
                  className="w-9 h-9 flex items-center justify-center text-brand-700 hover:bg-brand-50 rounded-full"
                >
                  +
                </button>
              </div>
            </div>
          )}

          <button
            onClick={handleAddToCart}
            disabled={product.stock < 1}
            className="w-full md:w-auto bg-brand-500 text-white font-semibold px-8 py-3 rounded-full hover:bg-brand-600 transition disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {product.stock > 0 ? 'Add to Cart' : 'Out of Stock'}
          </button>
        </div>
      </div>

      {/* Reviews section */}
      {product.reviews?.length > 0 && (
        <div className="mt-16 max-w-2xl">
          <h2 className="font-display text-xl font-bold text-brand-900 mb-6">Customer Reviews</h2>
          <div className="space-y-5">
            {product.reviews.map((review, i) => (
              <div key={i} className="bg-white rounded-xl border border-brand-100 p-5">
                <div className="flex items-center justify-between mb-2">
                  <span className="font-medium text-brand-900">{review.name}</span>
                  <span className="text-accent-500 text-sm">{'★'.repeat(review.rating)}</span>
                </div>
                <p className="text-brand-700 text-sm">{review.comment}</p>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default ProductDetail;