import { NavLink, Outlet } from 'react-router-dom';

const links = [
  { to: '/admin/dashboard', label: 'Dashboard' },
  { to: '/admin/products', label: 'Products' },
  { to: '/admin/orders', label: 'Orders' },
  { to: '/admin/users', label: 'Users' },
];

const AdminLayout = () => (
  <div className='flex min-h-screen bg-gray-100'>
    {/* Sidebar */}
    <aside className='w-56 bg-white shadow-md flex flex-col py-6 px-4 gap-2'>
      <p className='text-xs font-bold text-gray-400 uppercase tracking-widest mb-4 px-2'>Admin Panel</p>
      {links.map((link) => (
        <NavLink
          key={link.to}
          to={link.to}
          className={({ isActive }) =>
            `px-4 py-2.5 rounded-lg text-sm font-medium transition ${
              isActive ? 'bg-blue-600 text-white' : 'text-gray-600 hover:bg-gray-100'
            }`
          }
        >
          {link.label}
        </NavLink>
      ))}
    </aside>

    {/* Main content */}
    <main className='flex-1 overflow-y-auto'>
      <Outlet />
    </main>
  </div>
);

export default AdminLayout;