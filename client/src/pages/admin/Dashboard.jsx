import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchDashboardStats, fetchSalesChart } from '../../redux/slices/adminSlice';
import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid,
  Tooltip, ResponsiveContainer
} from 'recharts';

const StatCard = ({ title, value, color }) => (
  <div className={`bg-white rounded-xl shadow p-6 border-l-4 ${color}`}>
    <p className='text-sm text-gray-500'>{title}</p>
    <p className='text-2xl font-bold mt-1'>{value}</p>
  </div>
);

const Dashboard = () => {
  const dispatch = useDispatch();
  const { stats, salesChart } = useSelector((state) => state.admin);
   console.log("salechart data:", salesChart)
   console.log("stats data:", stats)
  useEffect(() => {
    dispatch(fetchDashboardStats());
    dispatch(fetchSalesChart());
  }, [dispatch]);

  if (!stats) return <div className='p-8 text-gray-500'>Loading dashboard...</div>;

  return (
    <div className='p-6 space-y-8'>
      <h1 className='text-2xl font-bold text-gray-800'>Dashboard</h1>

      {/* Stat Cards */}
      <div className='grid grid-cols-2 md:grid-cols-4 gap-4'>
        <StatCard title='Total Revenue' value={`₹${stats.totalRevenue.toLocaleString()}`} color='border-blue-500' />
        <StatCard title='Total Orders' value={stats.totalOrders} color='border-green-500' />
        <StatCard title='Total Products' value={stats.totalProducts} color='border-purple-500' />
        <StatCard title='Total Users' value={stats.totalUsers} color='border-orange-500' />
      </div>

      {/* Sales Chart */}
      <div className='bg-white rounded-xl shadow p-6'>
        <h2 className='text-lg font-semibold text-gray-700 mb-4'>Monthly Revenue</h2>
        <ResponsiveContainer width='100%' height={300}>
          <AreaChart data={salesChart}>
            <defs>
              <linearGradient id='colorRevenue' x1='0' y1='0' x2='0' y2='1'>
                <stop offset='5%' stopColor='#3b82f6' stopOpacity={0.3} />
                <stop offset='95%' stopColor='#3b82f6' stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray='3 3' stroke='#f0f0f0' />
            <XAxis dataKey='month' tick={{ fontSize: 12 }} />
            <YAxis tick={{ fontSize: 12 }} tickFormatter={(v) => `₹${v}`} />
            <Tooltip formatter={(value) => [`₹${value}`, 'Revenue']} />
            <Area
              type='monotone'
              dataKey='revenue'
              stroke='#3b82f6'
              fill='url(#colorRevenue)'
              strokeWidth={2}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>

      {/* Top Products */}
      <div className='bg-white rounded-xl shadow p-6'>
        <h2 className='text-lg font-semibold text-gray-700 mb-4'>Top Selling Products</h2>
        <table className='w-full text-sm'>
          <thead>
            <tr className='text-left text-gray-500 border-b'>
              <th className='pb-2'>Product</th>
              <th className='pb-2'>Units Sold</th>
              <th className='pb-2'>Revenue</th>
            </tr>
          </thead>
          <tbody>
            {stats.topProducts.map((p) => (
              <tr key={p._id} className='border-b last:border-0'>
                <td className='py-3'>{p.name}</td>
                <td className='py-3'>{p.totalSold}</td>
                <td className='py-3'>₹{p.revenue.toLocaleString()}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Dashboard;