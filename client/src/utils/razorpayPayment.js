import API from '../api/axios';

export const handleRazorpayPayment = async ({ amount, orderId, userInfo, onSuccess, onFailure }) => {
  try {
    // 1. Create Razorpay order on backend
    const { data } = await API.post('/payment/create-order', { amount });

    // 2. Configure Razorpay checkout options
    const options = {
      key: data.keyId,
      amount: data.amount,
      currency: data.currency,
      name: 'ShopWave',
      description: 'Order Payment',
      order_id: data.orderId,
      handler: async function (response) {
        // 3. On success, verify the payment on backend
        try {
          const verifyRes = await API.post('/payment/verify', {
            razorpay_order_id: response.razorpay_order_id,
            razorpay_payment_id: response.razorpay_payment_id,
            razorpay_signature: response.razorpay_signature,
            orderId: orderId,
          });
          // console.log(verifyRes);
          onSuccess(verifyRes.data.order);
        } catch (err) {
          onFailure(err.response?.data?.message || 'Payment verification failed');
        }
      },
      prefill: {
        name: userInfo.name,
        email: userInfo.email,
      },
      theme: { color: '#3b82f6' },
      modal: {
        ondismiss: function () {
          onFailure('Payment cancelled by user');
        },
      },
    };

    const razorpayObject = new window.Razorpay(options);
    razorpayObject.open();
  } catch (err) {
    onFailure(err.response?.data?.message || 'Failed to initiate payment');
  }
};