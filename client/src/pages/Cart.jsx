import { Link, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { removeFromCart, updateQty } from '../redux/slices/cartSlice';
import toast from 'react-hot-toast';

const Cart = () => {
  const { items } = useSelector((state) => state.cart);
  const { user } = useSelector((state) => state.auth);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const itemsPrice = items.reduce((sum, item) => sum + item.price * item.qty, 0);
  const shippingPrice = itemsPrice > 1000 || itemsPrice === 0 ? 0 : 50;
  const totalPrice = itemsPrice + shippingPrice;

  const handleQtyChange = (productId, newQty, stock) => {
    if (newQty < 1) return;
    if (newQty > stock) {
      toast.error('Cannot exceed available stock');
      return;
    }
    dispatch(updateQty({ product: productId, qty: newQty }));
  };

  const handleCheckout = () => {
    if (!user) {
      toast.error('Please sign in to checkout');
      navigate('/login', { state: { from: '/checkout' } });
      return;
    }
    navigate('/checkout');
  };

  if (items.length === 0) {
    return (
      <div className="max-w-3xl mx-auto px-5 py-20 text-center">
        <div className="text-5xl mb-4">🛒</div>
        <h1 className="font-display text-2xl font-bold text-brand-900 mb-2">Your cart is empty</h1>
        <p className="text-brand-700 mb-6">Looks like you haven't added anything yet.</p>
        <Link
          to="/products"
          className="inline-block bg-brand-500 text-white font-semibold px-6 py-3 rounded-full hover:bg-brand-600 transition"
        >
          Start Shopping
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto px-5 py-10">
      <h1 className="font-display text-3xl font-bold text-brand-900 mb-8">Shopping Cart</h1>

      <div className="grid md:grid-cols-[1fr_320px] gap-8">
        {/* Cart items */}
        <div className="space-y-4">
          {items.map((item) => (
            <div
              key={item.product}
              className="flex gap-4 bg-white rounded-xl border border-brand-100 p-4"
            >
              <img src={item.image} alt={item.name} className="w-20 h-20 rounded-lg object-cover bg-brand-50" />

              <div className="flex-1">
                <Link to={`/products/${item.product}`} className="font-medium text-brand-900 hover:text-accent-500">
                  {item.name}
                </Link>
                <p className="text-brand-900 font-display font-bold mt-1">₹{item.price.toLocaleString()}</p>

                <div className="flex items-center gap-3 mt-2">
                  <div className="flex items-center border border-brand-100 rounded-full">
                    <button
                      onClick={() => handleQtyChange(item.product, item.qty - 1, item.stock)}
                      className="w-7 h-7 flex items-center justify-center text-brand-700 hover:bg-brand-50 rounded-full text-sm"
                    >
                      −
                    </button>
                    <span className="w-8 text-center text-sm font-medium">{item.qty}</span>
                    <button
                      onClick={() => handleQtyChange(item.product, item.qty + 1, item.stock)}
                      className="w-7 h-7 flex items-center justify-center text-brand-700 hover:bg-brand-50 rounded-full text-sm"
                    >
                      +
                    </button>
                  </div>

                  <button
                    onClick={() => dispatch(removeFromCart(item.product))}
                    className="text-xs text-accent-600 hover:underline"
                  >
                    Remove
                  </button>
                </div>
              </div>

              <div className="text-right">
                <p className="font-display font-bold text-brand-900">
                  ₹{(item.price * item.qty).toLocaleString()}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Order summary */}
        <div className="bg-white rounded-2xl border border-brand-100 p-6 h-fit">
          <h2 className="font-display font-bold text-lg text-brand-900 mb-4">Order Summary</h2>

          <div className="space-y-2 text-sm">
            <div className="flex justify-between text-brand-700">
              <span>Subtotal</span>
              <span>₹{itemsPrice.toLocaleString()}</span>
            </div>
            <div className="flex justify-between text-brand-700">
              <span>Shipping</span>
              <span>{shippingPrice === 0 ? 'Free' : `₹${shippingPrice}`}</span>
            </div>
            {shippingPrice > 0 && (
              <p className="text-xs text-accent-600">
                Add ₹{(1000 - itemsPrice).toLocaleString()} more for free shipping
              </p>
            )}
          </div>

          <div className="border-t border-brand-100 my-4 pt-4 flex justify-between font-display font-bold text-lg text-brand-900">
            <span>Total</span>
            <span>₹{totalPrice.toLocaleString()}</span>
          </div>

          <button
            onClick={handleCheckout}
            className="w-full bg-brand-500 text-white font-semibold py-3 rounded-full hover:bg-brand-600 transition"
          >
            Proceed to Checkout
          </button>
        </div>
      </div>
    </div>
  );
};

export default Cart;