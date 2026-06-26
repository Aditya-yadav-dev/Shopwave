import { BrowserRouter, Routes, Route } from 'react-router-dom';
import AdminRoute from './components/AdminRoute';
import AdminLayout from './pages/admin/AdminLayout';
import Dashboard from './pages/admin/Dashboard';
import AdminOrders from './pages/admin/AdminOrders';
import AdminUsers from './pages/admin/AdminUsers';
// import other pages...

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Public routes */}
        {/* ... your existing routes ... */}

        {/* Admin routes */}
        <Route element={<AdminRoute />}>
          <Route element={<AdminLayout />}>
            <Route path='/admin/dashboard' element={<Dashboard />} />
            <Route path='/admin/orders' element={<AdminOrders />} />
            <Route path='/admin/users' element={<AdminUsers />} />
            {/* Phase 3 product management page goes under /admin/products */}
          </Route>
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;