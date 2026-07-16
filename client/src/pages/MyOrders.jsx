import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { fetchMyOrders } from '../redux/slices/orderSlice';

const STATUS_COLORS = {
  Pending: 'bg-yellow-100 text-yellow-700',
  Processing: 'bg-blue-100 text-blue-700',
  Shipped: 'bg-purple-100 text-purple-700',
  Delivered: 'bg-green-100 text-green-700',
  Cancelled: 'bg-red-100 text-red-700',
};

const MyOrders = () => {
  const dispatch = useDispatch();
  const { orders, loading } = useSelector((state) => state.order);

  useEffect(() => {
    dispatch(fetchMyOrders());
  }, [dispatch]);

  return (
    <div className="max-w-4xl mx-auto px-5 py-10">
      <h1 className="font-display text-3xl font-bold text-brand-900 mb-8">My Orders</h1>

      {loading ? (
        <div className="space-y-3">
          {[...Array(3)].map((_, i) => (
            <div key={i} className="h-24 bg-brand-50 rounded-xl animate-pulse" />
          ))}
        </div>
      ) : orders.length === 0 ? (
        <div className="text-center py-16 bg-white rounded-2xl border border-brand-100">
          <p className="text-brand-700 mb-4">You haven't placed any orders yet.</p>
          <Link to="/products" className="text-accent-500 font-semibold hover:underline">
            Start shopping →
          </Link>
        </div>
      ) : (
        <div className="space-y-4">
          {orders.map((order) => (
            <Link
              key={order._id}
              to={`/orders/${order._id}`}
              className="block bg-white rounded-xl border border-brand-100 p-5 hover:shadow-md transition"
            >
              <div className="flex items-center justify-between mb-3">
                <div>
                  <p className="text-xs text-brand-400 font-mono">
                    Order #{order._id.slice(-8).toUpperCase()}
                  </p>
                  <p className="text-sm text-brand-700">
                    Placed on {new Date(order.createdAt).toLocaleDateString()}
                  </p>
                </div>
                <span className={`px-3 py-1 rounded-full text-xs font-semibold ${STATUS_COLORS[order.status]}`}>
                  {order.status}
                </span>
              </div>

              <div className="flex items-center gap-2 mb-3 overflow-hidden">
                {order.items.slice(0, 4).map((item, i) => (
                  <img
                    key={i}
                    src={item.image}
                    alt=""
                    className="w-12 h-12 rounded-lg object-cover bg-brand-50 flex-shrink-0"
                  />
                ))}
                {order.items.length > 4 && (
                  <span className="text-xs text-brand-500">+{order.items.length - 4} more</span>
                )}
              </div>

              <div className="flex justify-between items-center pt-3 border-t border-brand-100">
                <span className="text-sm text-brand-700">{order.items.length} item(s)</span>
                <span className="font-display font-bold text-brand-900">
                  ₹{order.totalPrice.toLocaleString()}
                </span>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
};

export default MyOrders;