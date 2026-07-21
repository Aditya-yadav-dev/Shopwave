import User from '../models/userModel.js';
import Order from '../models/orderModel.js';
import Product from '../models/productModel.js';

// @desc   Get dashboard stats
// @route  GET /api/admin/stats
export const getDashboardStats = async (req, res) => {
  const totalUsers = await User.countDocuments({ role: 'customer' });
  const totalOrders = await Order.countDocuments();
  const totalProducts = await Product.countDocuments();

  const revenueResult = await Order.aggregate([
    { $match: { isPaid: true } },
    { $group: { _id: null, total: { $sum: '$totalPrice' } } },
  ]);
  // console.log('Revenue Result:', revenueResult);
  const totalRevenue = revenueResult[0]?.total || 0;

  const ordersByStatus = await Order.aggregate([
    { $group: { _id: '$status', count: { $sum: 1 } } }, 
  ]);

  const topProducts = await Order.aggregate([
    { $unwind: '$items' },
    {
      $group: {
        _id: '$items.product',
        name: { $first: '$items.name' },
        totalSold: { $sum: '$items.qty' },
        revenue: { $sum: { $multiply: ['$items.price', '$items.qty'] } },
      },
    },
    { $sort: { totalSold: -1 } },
    { $limit: 5 },
  ]);

  // console.log("top products in adminController",topProducts);

  res.json({ totalUsers, totalOrders, totalProducts, totalRevenue, ordersByStatus, topProducts });
};

// @desc   Get monthly sales data for chart
// @route  GET /api/admin/sales-chart
export const getSalesChart = async (req, res) => {
  const salesData = await Order.aggregate([
    { $match: { isPaid: true } },
    {
      $group: {
        _id: {
          year: { $year: '$paidAt' },
          month: { $month: '$paidAt' },
        },
        revenue: { $sum: '$totalPrice' },
        orders: { $sum: 1 },
      },
    },
    { $sort: { '_id.year': 1, '_id.month': 1 } },
    { $limit: 12 },
  ]);

  const months = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];

  const formatted = salesData.map((d) => ({
    month: months[d._id.month - 1],
    revenue: d.revenue,
    orders: d.orders,
  }));

  res.json(formatted);
};

// @desc   Get all users
// @route  GET /api/admin/users
export const getAllUsers = async (req, res) => {
  const users = await User.find({}).select('-password').sort({ createdAt: -1 });
  res.json(users);
};

// @desc   Delete a user
// @route  DELETE /api/admin/users/:id
export const deleteUser = async (req, res) => {
  const user = await User.findById(req.params.id);

  if (!user) {
    res.status(404);
    throw new Error('User not found');
  }

  if (user.role === 'admin') {
    res.status(400);
    throw new Error('Cannot delete an admin user');
  }

  await user.deleteOne();
  res.json({ message: 'User removed' });
};

// @desc   Toggle user role between customer and admin
// @route  PUT /api/admin/users/:id/role
export const updateUserRole = async (req, res) => {
  // console.log('Updating role for user ID:', req.params.id);
  const user = await User.findById(req.params.id);

  if (!user) {
    res.status(404);
    throw new Error('User not found');
  }
//  console.log('Current role of user:', user.role);
  user.role = user.role === 'admin' ? 'customer' : 'admin';
  // console.log('New role of user:', user.role);
  const updated = await user.save();
  // console.log('Updated role of user:', updated.role);

  res.json({ _id: updated._id, name: updated.name, email: updated.email, role: updated.role });
};