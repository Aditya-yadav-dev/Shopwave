import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchAllOrders } from '../../redux/slices/orderSlice';
import { updateOrderStatus } from '../../redux/slices/adminSlice';
import toast from 'react-hot-toast';

const STATUS_OPTIONS = ['Pending', 'Processing', 'Shipped', 'Delivered', 'Cancelled'];

const STATUS_COLORS = {
  Pending: 'bg-yellow-100 text-yellow-700',
  Processing: 'bg-blue-100 text-blue-700',
  Shipped: 'bg-purple-100 text-purple-700',
  Delivered: 'bg-green-100 text-green-700',
  Cancelled: 'bg-red-100 text-red-700',
};

const AdminOrders = () => {
  const dispatch = useDispatch();
  const { orders } = useSelector((state) => state.orders);
  const [filter, setFilter] = useState('All');

  useEffect(() => {
    dispatch(fetchAllOrders());
  }, [dispatch]);

  const handleStatusChange = async (orderId, status) => {
    try {
      await dispatch(updateOrderStatus({ id: orderId, status })).unwrap();
      toast.success(`Status updated to ${status}`);
      dispatch(fetchAllOrders());
    } catch (err) {
      toast.error(err);
    }
  };

  const filtered = filter === 'All' ? orders : orders.filter((o) => o.status === filter);

  return (
    <div className='p-6'>
      <h1 className='text-2xl font-bold text-gray-800 mb-6'>Orders</h1>

      {/* Filter tabs */}
      <div className='flex gap-2 mb-6 flex-wrap'>
        {['All', ...STATUS_OPTIONS].map((s) => (
          <button
            key={s}
            onClick={() => setFilter(s)}
            className={`px-4 py-1.5 rounded-full text-sm font-medium border transition
              ${filter === s ? 'bg-blue-600 text-white border-blue-600' : 'bg-white text-gray-600 border-gray-300 hover:border-blue-400'}`}
          >
            {s}
          </button>
        ))}
      </div>

      <div className='bg-white rounded-xl shadow overflow-x-auto'>
        <table className='w-full text-sm'>
          <thead>
            <tr className='text-left text-gray-500 border-b bg-gray-50'>
              <th className='px-4 py-3'>Order ID</th>
              <th className='px-4 py-3'>Customer</th>
              <th className='px-4 py-3'>Total</th>
              <th className='px-4 py-3'>Paid</th>
              <th className='px-4 py-3'>Status</th>
              <th className='px-4 py-3'>Update Status</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((order) => (
              <tr key={order._id} className='border-b last:border-0 hover:bg-gray-50'>
                <td className='px-4 py-3 font-mono text-xs'>{order._id.slice(-8).toUpperCase()}</td>
                <td className='px-4 py-3'>{order.user?.name || 'N/A'}</td>
                <td className='px-4 py-3'>₹{order.totalPrice.toLocaleString()}</td>
                <td className='px-4 py-3'>
                  <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${order.isPaid ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
                    {order.isPaid ? 'Paid' : 'Unpaid'}
                  </span>
                </td>
                <td className='px-4 py-3'>
                  <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${STATUS_COLORS[order.status]}`}>
                    {order.status}
                  </span>
                </td>
                <td className='px-4 py-3'>
                  <select
                    value={order.status}
                    onChange={(e) => handleStatusChange(order._id, e.target.value)}
                    className='border rounded px-2 py-1 text-sm focus:outline-none focus:border-blue-400'
                  >
                    {STATUS_OPTIONS.map((s) => (
                      <option key={s} value={s}>{s}</option>
                    ))}
                  </select>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default AdminOrders;