import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { createOrder } from '../redux/slices/orderSlice';
import { clearCart, saveShippingAddress } from '../redux/slices/cartSlice';
import { handleRazorpayPayment } from '../utils/razorpayPayment';
import toast from 'react-hot-toast';

const Checkout = () => {
  const { items, shippingAddress } = useSelector((state) => state.cart);
  const { user } = useSelector((state) => state.auth);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    fullName: shippingAddress?.fullName || user?.name || '',
    address: shippingAddress?.address || '',
    city: shippingAddress?.city || '',
    pincode: shippingAddress?.pincode || '',
    phone: shippingAddress?.phone || '',
  });
  const [placing, setPlacing] = useState(false);

  const itemsPrice = items.reduce((sum, item) => sum + item.price * item.qty, 0);
  const shippingPrice = itemsPrice > 1000 ? 0 : 50;
  const totalPrice = itemsPrice + shippingPrice;

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handlePlaceOrder = async (e) => {
    e.preventDefault();
    setPlacing(true);
    dispatch(saveShippingAddress(form));

    try {
      const orderPayload = {
        items: items.map((item) => ({
          product: item.product,
          name: item.name,
          image: item.image,
          price: item.price,
          qty: item.qty,
        })),
        shippingAddress: form,
        paymentMethod: 'Razorpay',
        itemsPrice,
        shippingPrice,
        totalPrice,
      };

      const order = await dispatch(createOrder(orderPayload)).unwrap();

      handleRazorpayPayment({
        amount: totalPrice,
        orderId: order._id,
        userInfo: user,
        onSuccess: () => {
          toast.success('Payment successful! Order placed.');
          dispatch(clearCart());
          navigate(`/orders/${order._id}`);
        },
        onFailure: (msg) => {
          toast.error(msg);
          setPlacing(false);
        },
      });
    } catch (err) {
      toast.error(err || 'Failed to place order');
      setPlacing(false);
    }
  };

  if (items.length === 0) {
    navigate('/cart');
    return null;
  }

  return (
    <div className="max-w-5xl mx-auto px-5 py-10">
      <h1 className="font-display text-3xl font-bold text-brand-900 mb-8">Checkout</h1>

      <form onSubmit={handlePlaceOrder} className="grid md:grid-cols-[1fr_320px] gap-8">
        {/* Shipping form */}
        <div className="bg-white rounded-2xl border border-brand-100 p-6">
          <h2 className="font-display font-bold text-lg text-brand-900 mb-5">Shipping Address</h2>

          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-brand-900 mb-1.5">Full Name</label>
              <input
                type="text"
                name="fullName"
                required
                value={form.fullName}
                onChange={handleChange}
                className="w-full px-4 py-2.5 rounded-lg border border-brand-100 focus:outline-none focus:ring-2 focus:ring-brand-400"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-brand-900 mb-1.5">Address</label>
              <input
                type="text"
                name="address"
                required
                value={form.address}
                onChange={handleChange}
                placeholder="House no, street, area"
                className="w-full px-4 py-2.5 rounded-lg border border-brand-100 focus:outline-none focus:ring-2 focus:ring-brand-400"
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-brand-900 mb-1.5">City</label>
                <input
                  type="text"
                  name="city"
                  required
                  value={form.city}
                  onChange={handleChange}
                  className="w-full px-4 py-2.5 rounded-lg border border-brand-100 focus:outline-none focus:ring-2 focus:ring-brand-400"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-brand-900 mb-1.5">Pincode</label>
                <input
                  type="text"
                  name="pincode"
                  required
                  value={form.pincode}
                  onChange={handleChange}
                  className="w-full px-4 py-2.5 rounded-lg border border-brand-100 focus:outline-none focus:ring-2 focus:ring-brand-400"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-brand-900 mb-1.5">Phone Number</label>
              <input
                type="tel"
                name="phone"
                required
                value={form.phone}
                onChange={handleChange}
                placeholder="10-digit mobile number"
                className="w-full px-4 py-2.5 rounded-lg border border-brand-100 focus:outline-none focus:ring-2 focus:ring-brand-400"
              />
            </div>
          </div>

          <div className="mt-6 p-4 bg-brand-50 rounded-xl flex items-center gap-3">
            <span className="text-xl">🔒</span>
            <p className="text-sm text-brand-700">
              Payment is processed securely via Razorpay. We never store your card details.
            </p>
          </div>
        </div>

        {/* Order summary */}
        <div className="bg-white rounded-2xl border border-brand-100 p-6 h-fit">
          <h2 className="font-display font-bold text-lg text-brand-900 mb-4">Order Summary</h2>

          <div className="space-y-3 mb-4 max-h-60 overflow-y-auto">
            {items.map((item) => (
              <div key={item.product} className="flex gap-3 text-sm">
                <img src={item.image} alt="" className="w-12 h-12 rounded-lg object-cover bg-brand-50" />
                <div className="flex-1">
                  <p className="text-brand-900 font-medium line-clamp-1">{item.name}</p>
                  <p className="text-brand-500">Qty: {item.qty}</p>
                </div>
                <p className="text-brand-900 font-medium">₹{(item.price * item.qty).toLocaleString()}</p>
              </div>
            ))}
          </div>

          <div className="border-t border-brand-100 pt-4 space-y-2 text-sm">
            <div className="flex justify-between text-brand-700">
              <span>Subtotal</span>
              <span>₹{itemsPrice.toLocaleString()}</span>
            </div>
            <div className="flex justify-between text-brand-700">
              <span>Shipping</span>
              <span>{shippingPrice === 0 ? 'Free' : `₹${shippingPrice}`}</span>
            </div>
          </div>

          <div className="border-t border-brand-100 my-4 pt-4 flex justify-between font-display font-bold text-lg text-brand-900">
            <span>Total</span>
            <span>₹{totalPrice.toLocaleString()}</span>
          </div>

          <button
            type="submit"
            disabled={placing}
            className="w-full bg-accent-500 text-white font-semibold py-3 rounded-full hover:bg-accent-600 transition disabled:opacity-60"
          >
            {placing ? 'Processing...' : `Pay ₹${totalPrice.toLocaleString()}`}
          </button>
        </div>
      </form>
    </div>
  );
};

export default Checkout;



// import { handleRazorpayPayment } from '../utils/razorpayPayment';
// import { useSelector, useDispatch } from 'react-redux';
// import { createOrder, clearCart } from '../redux/slices/...';
// import toast from 'react-hot-toast';

// const Checkout = () => {
//   const { user } = useSelector((state) => state.auth);
//   const { items, shippingAddress } = useSelector((state) => state.cart);
//   const dispatch = useDispatch();

//   const itemsPrice = items.reduce((sum, item) => sum + item.price * item.qty, 0);
//   const shippingPrice = itemsPrice > 1000 ? 0 : 50;
//   const totalPrice = itemsPrice + shippingPrice;

//   const placeOrder = async () => {
//     try {
//       // Step 1: create the order in our DB first (status: Pending, isPaid: false)
//       const orderRes = await dispatch(
//         createOrder({ items, shippingAddress, paymentMethod: 'Razorpay', itemsPrice, shippingPrice, totalPrice })
//       ).unwrap();

//       // Step 2: trigger Razorpay payment for that order
//       handleRazorpayPayment({
//         amount: totalPrice,
//         orderId: orderRes._id,
//         userInfo: user,
//         onSuccess: (paidOrder) => {
//           toast.success('Payment successful!');
//           dispatch(clearCart());
//           // redirect to order success page
//         },
//         onFailure: (msg) => {
//           toast.error(msg);
//         },
//       });
//     } catch (err) {
//       toast.error('Failed to place order');
//     }
//   };

//   return (
//     <button onClick={placeOrder}>Place Order</button>
//     // build the full UI around this
//   );
// };

// export default Checkout;