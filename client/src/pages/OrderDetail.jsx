import { useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { fetchOrderById } from '../redux/slices/orderSlice';

const STATUS_COLORS = {
  Pending: 'bg-yellow-100 text-yellow-700',
  Processing: 'bg-blue-100 text-blue-700',
  Shipped: 'bg-purple-100 text-purple-700',
  Delivered: 'bg-green-100 text-green-700',
  Cancelled: 'bg-red-100 text-red-700',
};

const STATUS_STEPS = ['Pending', 'Processing', 'Shipped', 'Delivered'];

const OrderDetail = () => {
  const { id } = useParams();
  const dispatch = useDispatch();
  const { currentOrder: order, loading } = useSelector((state) => state.order);

  useEffect(() => {
    dispatch(fetchOrderById(id));
  }, [dispatch, id]);

  if (loading || !order) {
    return <div className="max-w-4xl mx-auto px-5 py-16 text-center text-brand-500">Loading order...</div>;
  }

  const currentStepIndex = STATUS_STEPS.indexOf(order.status);

  return (
    <div className="max-w-4xl mx-auto px-5 py-10">
      <div className="flex items-center justify-between mb-2">
        <h1 className="font-display text-2xl font-bold text-brand-900">
          Order #{order._id.slice(-8).toUpperCase()}
        </h1>
        <span className={`px-3 py-1 rounded-full text-xs font-semibold ${STATUS_COLORS[order.status]}`}>
          {order.status}
        </span>
      </div>
      <p className="text-brand-700 text-sm mb-8">
        Placed on {new Date(order.createdAt).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' })}
      </p>

      {/* Status tracker */}
      {order.status !== 'Cancelled' && (
        <div className="bg-white rounded-2xl border border-brand-100 p-6 mb-6">
          <div className="flex items-center justify-between">
            {STATUS_STEPS.map((step, i) => (
              <div key={step} className="flex-1 flex items-center">
                <div className="flex flex-col items-center flex-shrink-0">
                  <div
                    className={`w-9 h-9 rounded-full flex items-center justify-center text-sm font-bold ${
                      i <= currentStepIndex ? 'bg-brand-500 text-white' : 'bg-brand-50 text-brand-300'
                    }`}
                  >
                    {i < currentStepIndex ? '✓' : i + 1}
                  </div>
                  <span className="text-xs mt-2 text-brand-700 font-medium">{step}</span>
                </div>
                {i < STATUS_STEPS.length - 1 && (
                  <div className={`flex-1 h-0.5 mx-2 ${i < currentStepIndex ? 'bg-brand-500' : 'bg-brand-50'}`} />
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      <div className="grid md:grid-cols-[1fr_300px] gap-6">
        {/* Items */}
        <div className="bg-white rounded-2xl border border-brand-100 p-6">
          <h2 className="font-display font-bold text-brand-900 mb-4">Items</h2>
          <div className="space-y-4">
            {order.items.map((item, i) => (
              <div key={i} className="flex gap-4">
                <img src={item.image} alt="" className="w-16 h-16 rounded-lg object-cover bg-brand-50" />
                <div className="flex-1">
                  <p className="font-medium text-brand-900">{item.name}</p>
                  <p className="text-sm text-brand-500">Qty: {item.qty}</p>
                </div>
                <p className="font-medium text-brand-900">₹{(item.price * item.qty).toLocaleString()}</p>
              </div>
            ))}
          </div>

          <div className="border-t border-brand-100 mt-4 pt-4 space-y-2 text-sm">
            <div className="flex justify-between text-brand-700">
              <span>Subtotal</span>
              <span>₹{order.itemsPrice.toLocaleString()}</span>
            </div>
            <div className="flex justify-between text-brand-700">
              <span>Shipping</span>
              <span>{order.shippingPrice === 0 ? 'Free' : `₹${order.shippingPrice}`}</span>
            </div>
            <div className="flex justify-between font-display font-bold text-brand-900 text-base pt-2">
              <span>Total</span>
              <span>₹{order.totalPrice.toLocaleString()}</span>
            </div>
          </div>
        </div>

        {/* Shipping + payment info */}
        <div className="space-y-4">
          <div className="bg-white rounded-2xl border border-brand-100 p-5">
            <h2 className="font-display font-bold text-brand-900 mb-3 text-sm">Shipping Address</h2>
            <p className="text-sm text-brand-700 leading-relaxed">
              {order.shippingAddress.fullName}<br />
              {order.shippingAddress.address}<br />
              {order.shippingAddress.city} - {order.shippingAddress.pincode}<br />
              {order.shippingAddress.phone}
            </p>
          </div>

          <div className="bg-white rounded-2xl border border-brand-100 p-5">
            <h2 className="font-display font-bold text-brand-900 mb-3 text-sm">Payment</h2>
            <div className="flex items-center justify-between text-sm">
              <span className="text-brand-700">Method</span>
              <span className="text-brand-900 font-medium">{order.paymentMethod}</span>
            </div>
            <div className="flex items-center justify-between text-sm mt-1">
              <span className="text-brand-700">Status</span>
              <span className={`font-medium ${order.isPaid ? 'text-green-600' : 'text-accent-600'}`}>
                {order.isPaid ? 'Paid' : 'Pending'}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OrderDetail;