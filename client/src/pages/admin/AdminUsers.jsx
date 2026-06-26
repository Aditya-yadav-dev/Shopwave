import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchAllUsers, deleteUser, updateUserRole } from '../../redux/slices/adminSlice';
import toast from 'react-hot-toast';

const AdminUsers = () => {
  const dispatch = useDispatch();
  const { users } = useSelector((state) => state.admin);
  const { user: currentUser } = useSelector((state) => state.auth);

  useEffect(() => {
    dispatch(fetchAllUsers());
  }, [dispatch]);

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this user?')) return;
    try {
      await dispatch(deleteUser(id)).unwrap();
      toast.success('User deleted');
    } catch (err) {
      toast.error(err);
    }
  };

  const handleRoleToggle = async (id) => {
    try {
      await dispatch(updateUserRole(id)).unwrap();
      toast.success('Role updated');
    } catch (err) {
      toast.error(err);
    }
  };

  return (
    <div className='p-6'>
      <h1 className='text-2xl font-bold text-gray-800 mb-6'>Users</h1>
      <div className='bg-white rounded-xl shadow overflow-x-auto'>
        <table className='w-full text-sm'>
          <thead>
            <tr className='text-left text-gray-500 border-b bg-gray-50'>
              <th className='px-4 py-3'>Name</th>
              <th className='px-4 py-3'>Email</th>
              <th className='px-4 py-3'>Role</th>
              <th className='px-4 py-3'>Joined</th>
              <th className='px-4 py-3'>Actions</th>
            </tr>
          </thead>
          <tbody>
            {users.map((u) => (
              <tr key={u._id} className='border-b last:border-0 hover:bg-gray-50'>
                <td className='px-4 py-3'>{u.name}</td>
                <td className='px-4 py-3 text-gray-500'>{u.email}</td>
                <td className='px-4 py-3'>
                  <span className={`px-2 py-0.5 rounded-full text-xs font-medium
                    ${u.role === 'admin' ? 'bg-purple-100 text-purple-700' : 'bg-gray-100 text-gray-600'}`}>
                    {u.role}
                  </span>
                </td>
                <td className='px-4 py-3 text-gray-400'>
                  {new Date(u.createdAt).toLocaleDateString()}
                </td>
                <td className='px-4 py-3 flex gap-2'>
                  {u._id !== currentUser._id && (
                    <>
                      <button
                        onClick={() => handleRoleToggle(u._id)}
                        className='text-xs px-3 py-1 rounded border border-blue-400 text-blue-600 hover:bg-blue-50 transition'
                      >
                        {u.role === 'admin' ? 'Make Customer' : 'Make Admin'}
                      </button>
                      <button
                        onClick={() => handleDelete(u._id)}
                        className='text-xs px-3 py-1 rounded border border-red-400 text-red-600 hover:bg-red-50 transition'
                      >
                        Delete
                      </button>
                    </>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default AdminUsers;