import { handleRazorpayPayment } from '../utils/razorpayPayment';
import { useSelector, useDispatch } from 'react-redux';
import { createOrder, clearCart } from '../redux/slices/...';
import toast from 'react-hot-toast';

const Checkout = () => {
  const { user } = useSelector((state) => state.auth);
  const { items, shippingAddress } = useSelector((state) => state.cart);
  const dispatch = useDispatch();

  const itemsPrice = items.reduce((sum, item) => sum + item.price * item.qty, 0);
  const shippingPrice = itemsPrice > 1000 ? 0 : 50;
  const totalPrice = itemsPrice + shippingPrice;

  const placeOrder = async () => {
    try {
      // Step 1: create the order in our DB first (status: Pending, isPaid: false)
      const orderRes = await dispatch(
        createOrder({ items, shippingAddress, paymentMethod: 'Razorpay', itemsPrice, shippingPrice, totalPrice })
      ).unwrap();

      // Step 2: trigger Razorpay payment for that order
      handleRazorpayPayment({
        amount: totalPrice,
        orderId: orderRes._id,
        userInfo: user,
        onSuccess: (paidOrder) => {
          toast.success('Payment successful!');
          dispatch(clearCart());
          // redirect to order success page
        },
        onFailure: (msg) => {
          toast.error(msg);
        },
      });
    } catch (err) {
      toast.error('Failed to place order');
    }
  };

  return (
    <button onClick={placeOrder}>Place Order</button>
    // build the full UI around this
  );
};

export default Checkout;