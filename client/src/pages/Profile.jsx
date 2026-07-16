import { useSelector } from 'react-redux';
import { Link } from 'react-router-dom';

const Profile = () => {
  const { user } = useSelector((state) => state.auth);

  if (!user) return null;

  return (
    <div className="max-w-2xl mx-auto px-5 py-10">
      <h1 className="font-display text-3xl font-bold text-brand-900 mb-8">My Profile</h1>

      <div className="bg-white rounded-2xl border border-brand-100 p-8">
        <div className="flex items-center gap-4 mb-6">
          <div className="w-16 h-16 rounded-full bg-brand-500 text-white flex items-center justify-center text-2xl font-bold">
            {user.name.charAt(0).toUpperCase()}
          </div>
          <div>
            <h2 className="font-display font-bold text-lg text-brand-900">{user.name}</h2>
            <p className="text-brand-700 text-sm">{user.email}</p>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4 text-sm border-t border-brand-100 pt-6">
          <div>
            <p className="text-brand-500 mb-1">Account Type</p>
            <p className="font-medium text-brand-900 capitalize">{user.role}</p>
          </div>
          <div>
            <p className="text-brand-500 mb-1">Email</p>
            <p className="font-medium text-brand-900">{user.email}</p>
          </div>
        </div>

        <div className="border-t border-brand-100 mt-6 pt-6 flex gap-3">
          <Link
            to="/orders"
            className="text-sm font-semibold text-brand-500 hover:text-brand-600"
          >
            View My Orders →
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Profile;