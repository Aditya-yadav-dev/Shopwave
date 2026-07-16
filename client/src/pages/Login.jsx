import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate, Link, useLocation } from 'react-router-dom';
import { loginUser, clearError } from '../redux/slices/authSlice';
import toast from 'react-hot-toast';

const Login = () => {
  const [form, setForm] = useState({ email: '', password: '' });
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const location = useLocation();
  const { loading, error } = useSelector((state) => state.auth);

  const redirectTo = location.state?.from || '/';

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    dispatch(clearError());

    try {
      const result = await dispatch(loginUser(form)).unwrap();
      toast.success(`Welcome back, ${result.name}!`);
      navigate(redirectTo);
    } catch (err) {
      toast.error(err || 'Invalid email or password');
    }
  };

  return (
    <div className="min-h-[calc(100vh-64px)] flex items-center justify-center bg-cream px-4 py-12">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <h1 className="font-display text-3xl font-bold text-brand-900">Welcome back</h1>
          <p className="text-brand-700 text-sm mt-2">Sign in to continue to ShopWave</p>
        </div>

        <form onSubmit={handleSubmit} className="bg-white rounded-2xl shadow-sm border border-brand-100 p-8 space-y-5">
          <div>
            <label className="block text-sm font-medium text-brand-900 mb-1.5">Email</label>
            <input
              type="email"
              name="email"
              required
              value={form.email}
              onChange={handleChange}
              placeholder="you@example.com"
              className="w-full px-4 py-2.5 rounded-lg border border-brand-100 focus:outline-none focus:ring-2 focus:ring-brand-400 transition"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-brand-900 mb-1.5">Password</label>
            <input
              type="password"
              name="password"
              required
              value={form.password}
              onChange={handleChange}
              placeholder="Enter your password"
              className="w-full px-4 py-2.5 rounded-lg border border-brand-100 focus:outline-none focus:ring-2 focus:ring-brand-400 transition"
            />
          </div>

          {error && <p className="text-accent-600 text-sm">{error}</p>}

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-brand-500 text-white font-semibold py-2.5 rounded-lg hover:bg-brand-600 transition disabled:opacity-60"
          >
            {loading ? 'Signing in...' : 'Sign In'}
          </button>

          <p className="text-center text-sm text-brand-700">
            Don't have an account?{' '}
            <Link to="/register" className="text-accent-500 font-medium hover:underline">
              Create one
            </Link>
          </p>
        </form>
      </div>
    </div>
  );
};

export default Login;