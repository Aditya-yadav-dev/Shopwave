import crypto from 'crypto';
import razorpayInstance from '../utils/razorpay.js';
import Order from '../models/orderModel.js';

// @desc   Create a Razorpay order
// @route  POST /api/payment/create-order
export const createRazorpayOrder = async (req, res) => {
  const { amount } = req.body; // amount in rupees

  if (!amount || amount <= 0) {
    res.status(400);
    throw new Error('Invalid amount');
  }

  const options = {
    amount: Math.round(amount * 100), // Razorpay needs amount in paise
    currency: 'INR',
    receipt: `receipt_${Date.now()}`,
  };

  const razorpayOrder = await razorpayInstance.orders.create(options);

  res.status(201).json({
    orderId: razorpayOrder.id,
    amount: razorpayOrder.amount,
    currency: razorpayOrder.currency,
    keyId: process.env.RAZORPAY_KEY_ID,
  });
};

// @desc   Verify payment signature and mark order as paid
// @route  POST /api/payment/verify
export const verifyPayment = async (req, res) => {
  const { razorpay_order_id, razorpay_payment_id, razorpay_signature, orderId } = req.body;

  // Recreate the signature using our secret key
  const generatedSignature = crypto
    .createHmac('sha256', process.env.RAZORPAY_KEY_SECRET)
    .update(`${razorpay_order_id}|${razorpay_payment_id}`)
    .digest('hex');

  const isSignatureValid = generatedSignature === razorpay_signature;

  if (!isSignatureValid) {
    res.status(400);
    throw new Error('Payment verification failed — invalid signature');
  }

  // Signature is valid — mark our internal order as paid
  const order = await Order.findById(orderId);

  if (!order) {
    res.status(404);
    throw new Error('Order not found');
  }

  order.isPaid = true;
  order.paidAt = Date.now();
  order.status = 'Processing';
  order.paymentResult = {
    id: razorpay_payment_id,
    status: 'completed',
    razorpay_order_id: razorpay_order_id,
  };

  const updatedOrder = await order.save();

  res.json({ success: true, order: updatedOrder });
};