import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate, Link } from 'react-router-dom';
import { registerUser, clearError } from '../redux/slices/authSlice';
import toast from 'react-hot-toast';

const Register = () => {
  const [form, setForm] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
    adminCode: '',
  });
  const [showAdminField, setShowAdminField] = useState(false);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { loading, error } = useSelector((state) => state.auth);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    dispatch(clearError());

    if (form.password !== form.confirmPassword) {
      toast.error('Passwords do not match');
      return;
    }
    if (form.password.length < 6) {
      toast.error('Password must be at least 6 characters');
      return;
    }

    try {
      await dispatch(
        registerUser({
          name: form.name,
          email: form.email,
          password: form.password,
          adminCode: form.adminCode || undefined,
        })
      ).unwrap();
      toast.success('Account created! Welcome to ShopWave.');
      navigate('/');
    } catch (err) {
      toast.error(err || 'Registration failed');
    }
  };

  return (
    <div className="min-h-[calc(100vh-64px)] flex items-center justify-center bg-cream px-4 py-12">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <h1 className="font-display text-3xl font-bold text-brand-900">Create your account</h1>
          <p className="text-brand-700 text-sm mt-2">Join ShopWave and start shopping today</p>
        </div>

        <form onSubmit={handleSubmit} className="bg-white rounded-2xl shadow-sm border border-brand-100 p-8 space-y-5">
          <div>
            <label className="block text-sm font-medium text-brand-900 mb-1.5">Full Name</label>
            <input
              type="text"
              name="name"
              required
              value={form.name}
              onChange={handleChange}
              placeholder="Enter your full name"
              className="w-full px-4 py-2.5 rounded-lg border border-brand-100 focus:outline-none focus:ring-2 focus:ring-brand-400 transition"
            />
          </div>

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
              placeholder="At least 6 characters"
              className="w-full px-4 py-2.5 rounded-lg border border-brand-100 focus:outline-none focus:ring-2 focus:ring-brand-400 transition"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-brand-900 mb-1.5">Confirm Password</label>
            <input
              type="password"
              name="confirmPassword"
              required
              value={form.confirmPassword}
              onChange={handleChange}
              placeholder="Re-enter your password"
              className="w-full px-4 py-2.5 rounded-lg border border-brand-100 focus:outline-none focus:ring-2 focus:ring-brand-400 transition"
            />
          </div>

          {/* Admin code toggle */}
          <div>
            <button
              type="button"
              onClick={() => setShowAdminField(!showAdminField)}
              className="text-xs text-brand-400 hover:text-brand-600 underline underline-offset-2 transition"
            >
              {showAdminField ? 'Hide admin registration' : 'Registering as admin?'}
            </button>

            {showAdminField && (
              <div className="mt-3">
                <label className="block text-sm font-medium text-brand-900 mb-1.5">
                  Admin Secret Code
                </label>
                <input
                  type="password"
                  name="adminCode"
                  value={form.adminCode}
                  onChange={handleChange}
                  placeholder="Enter admin secret code"
                  className="w-full px-4 py-2.5 rounded-lg border border-brand-100 focus:outline-none focus:ring-2 focus:ring-brand-400 transition"
                />
                <p className="text-xs text-brand-400 mt-1">
                  Leave blank to register as a customer. Wrong code = customer account.
                </p>
              </div>
            )}
          </div>

          {error && <p className="text-accent-600 text-sm">{error}</p>}

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-brand-500 text-white font-semibold py-2.5 rounded-lg hover:bg-brand-600 transition disabled:opacity-60"
          >
            {loading ? 'Creating account...' : 'Create Account'}
          </button>

          <p className="text-center text-sm text-brand-700">
            Already have an account?{' '}
            <Link to="/login" className="text-accent-500 font-medium hover:underline">
              Sign in
            </Link>
          </p>
        </form>
      </div>
    </div>
  );
};

export default Register;