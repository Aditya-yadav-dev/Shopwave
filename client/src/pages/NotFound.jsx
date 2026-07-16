import { Link } from 'react-router-dom';

const NotFound = () => (
  <div className="min-h-[calc(100vh-64px)] flex flex-col items-center justify-center text-center px-5">
    <h1 className="font-display text-6xl font-bold text-brand-900 mb-2">404</h1>
    <p className="text-brand-700 mb-6">This page took a wrong turn somewhere.</p>
    <Link
      to="/"
      className="bg-brand-500 text-white font-semibold px-6 py-3 rounded-full hover:bg-brand-600 transition"
    >
      Back to Home
    </Link>
  </div>
);

export default NotFound;