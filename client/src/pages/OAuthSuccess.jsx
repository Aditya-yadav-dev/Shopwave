import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import API from '../api/axios';
import { loginUser } from '../redux/slices/authSlice';
import { setUser } from '../redux/slices/authSlice';
import toast from 'react-hot-toast';

const OAuthSuccess = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        // Cookie was already set by backend — just fetch profile to hydrate Redux
        const res = await API.get('/auth/profile');
        // Manually set the user in Redux state
        // dispatch({ type: 'auth/setUser', payload: res.data });
        dispatch(setUser(res.data));
        toast.success(`Welcome, ${res.data.name}!`);
        navigate('/');
      } catch (err) {
        toast.error('Google sign-in failed. Please try again.');
        navigate('/login');
      }
    };

    fetchProfile();
  }, []);

  return (
    <div className="min-h-[calc(100vh-64px)] flex items-center justify-center">
      <div className="text-center">
        <div className="w-12 h-12 border-4 border-brand-500 border-t-transparent rounded-full animate-spin mx-auto mb-4" />
        <p className="text-brand-700 font-medium">Signing you in with Google...</p>
      </div>
    </div>
  );
};

export default OAuthSuccess;