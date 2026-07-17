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

          {/* Divider */}
          <div className="flex items-center gap-3">
            <div className="flex-1 h-px bg-brand-100" />
            <span className="text-xs text-brand-400">or</span>
            <div className="flex-1 h-px bg-brand-100" />
          </div>

          {/* Google OAuth button */}

         <a href="http://localhost:5000/api/auth/google"
          className="flex items-center justify-center gap-3 w-full border border-brand-100 rounded-lg py-2.5 text-sm font-medium text-brand-900 hover:bg-brand-50 transition">

          {/* Google logo SVG */}
          <svg width="18" height="18" viewBox="0 0 48 48">
            <path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z" />
            <path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z" />
            <path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z" />
            <path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z" />
            <path fill="none" d="M0 0h48v48H0z" />
          </svg>
          Continue with Google
        </a>
      </form>
    </div>
    </div >
  );
};

export default Register;