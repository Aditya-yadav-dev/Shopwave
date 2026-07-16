import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchAllUsers, deleteUser, updateUserRole } from '../../redux/slices/adminSlice';
import toast from 'react-hot-toast';

const AdminUsers = () => {
  const dispatch = useDispatch();
  const { users } = useSelector((state) => state.admin);
  const { user: currentUser } = useSelector((state) => state.auth);
  const [roleConfirm, setRoleConfirm] = useState(null); // { id, name, currentRole }
  const [deleteConfirm, setDeleteConfirm] = useState(null); // { id, name }

  useEffect(() => {
    dispatch(fetchAllUsers());
  }, [dispatch]);

  const handleRoleToggle = async () => {
    try {
      const result = await dispatch(updateUserRole(roleConfirm.id)).unwrap();
      toast.success(
        `${result.name} is now ${result.role === 'admin' ? 'an Admin' : 'a Customer'}`
      );
      setRoleConfirm(null);
    } catch (err) {
      toast.error(err);
    }
  };

  const handleDelete = async () => {
    try {
      await dispatch(deleteUser(deleteConfirm.id)).unwrap();
      toast.success(`${deleteConfirm.name} has been deleted`);
      setDeleteConfirm(null);
    } catch (err) {
      toast.error(err);
    }
  };

  return (
    <div className="p-6">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-800">Users</h1>
        <p className="text-sm text-gray-500 mt-0.5">{users.length} registered users</p>
      </div>

      <div className="bg-white rounded-xl shadow overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="text-left text-gray-500 border-b bg-gray-50">
              <th className="px-4 py-3">User</th>
              <th className="px-4 py-3">Email</th>
              <th className="px-4 py-3">Role</th>
              <th className="px-4 py-3">Joined</th>
              <th className="px-4 py-3">Actions</th>
            </tr>
          </thead>
          <tbody>
            {users.length === 0 ? (
              <tr>
                <td colSpan={5} className="px-4 py-12 text-center text-gray-400">
                  No users found
                </td>
              </tr>
            ) : (
              users.map((u) => (
                <tr key={u._id} className="border-b last:border-0 hover:bg-gray-50">
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full bg-indigo-500 text-white flex items-center justify-center text-xs font-bold flex-shrink-0">
                        {u.name.charAt(0).toUpperCase()}
                      </div>
                      <span className="font-medium text-gray-800">{u.name}</span>
                      {u._id === currentUser._id && (
                        <span className="text-[10px] bg-indigo-100 text-indigo-600 font-semibold px-1.5 py-0.5 rounded">
                          You
                        </span>
                      )}
                    </div>
                  </td>
                  <td className="px-4 py-3 text-gray-500">{u.email}</td>
                  <td className="px-4 py-3">
                    <span
                      className={`px-2.5 py-1 rounded-full text-xs font-semibold ${
                        u.role === 'admin'
                          ? 'bg-purple-100 text-purple-700'
                          : 'bg-gray-100 text-gray-600'
                      }`}
                    >
                      {u.role === 'admin' ? '👑 Admin' : 'Customer'}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-gray-400">
                    {new Date(u.createdAt).toLocaleDateString('en-IN', {
                      day: 'numeric',
                      month: 'short',
                      year: 'numeric',
                    })}
                  </td>
                  <td className="px-4 py-3">
                    {u._id === currentUser._id ? (
                      <span className="text-xs text-gray-400 italic">Cannot modify yourself</span>
                    ) : (
                      <div className="flex gap-2">
                        <button
                          onClick={() =>
                            setRoleConfirm({ id: u._id, name: u.name, currentRole: u.role })
                          }
                          className={`text-xs px-3 py-1.5 rounded-lg border transition ${
                            u.role === 'admin'
                              ? 'border-orange-300 text-orange-600 hover:bg-orange-50'
                              : 'border-blue-300 text-blue-600 hover:bg-blue-50'
                          }`}
                        >
                          {u.role === 'admin' ? 'Remove Admin' : 'Make Admin'}
                        </button>
                        <button
                          onClick={() => setDeleteConfirm({ id: u._id, name: u.name })}
                          className="text-xs px-3 py-1.5 rounded-lg border border-red-300 text-red-600 hover:bg-red-50 transition"
                        >
                          Delete
                        </button>
                      </div>
                    )}
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* ── Role toggle confirm modal ─────────────────── */}
      {roleConfirm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm px-4">
          <div className="bg-white rounded-2xl shadow-xl p-6 w-full max-w-sm text-center">
            <div className="text-4xl mb-3">
              {roleConfirm.currentRole === 'admin' ? '⬇️' : '👑'}
            </div>
            <h3 className="text-lg font-bold text-gray-800 mb-2">
              {roleConfirm.currentRole === 'admin'
                ? `Remove admin from ${roleConfirm.name}?`
                : `Make ${roleConfirm.name} an Admin?`}
            </h3>
            <p className="text-sm text-gray-500 mb-6">
              {roleConfirm.currentRole === 'admin'
                ? 'They will lose access to the admin panel and all admin routes immediately.'
                : 'They will gain full access to the admin panel — products, orders, and user management.'}
            </p>
            <div className="flex gap-3">
              <button
                onClick={() => setRoleConfirm(null)}
                className="flex-1 px-4 py-2 rounded-lg border border-gray-200 text-sm text-gray-600 hover:bg-gray-50 transition"
              >
                Cancel
              </button>
              <button
                onClick={handleRoleToggle}
                className={`flex-1 px-4 py-2 rounded-lg text-white text-sm font-semibold transition ${
                  roleConfirm.currentRole === 'admin'
                    ? 'bg-orange-500 hover:bg-orange-600'
                    : 'bg-purple-600 hover:bg-purple-700'
                }`}
              >
                {roleConfirm.currentRole === 'admin' ? 'Yes, Remove' : 'Yes, Make Admin'}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ── Delete confirm modal ──────────────────────── */}
      {deleteConfirm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm px-4">
          <div className="bg-white rounded-2xl shadow-xl p-6 w-full max-w-sm text-center">
            <div className="text-4xl mb-3">🗑️</div>
            <h3 className="text-lg font-bold text-gray-800 mb-2">
              Delete {deleteConfirm.name}?
            </h3>
            <p className="text-sm text-gray-500 mb-6">
              This will permanently delete their account. Their past orders will remain in the
              system but will show no linked user.
            </p>
            <div className="flex gap-3">
              <button
                onClick={() => setDeleteConfirm(null)}
                className="flex-1 px-4 py-2 rounded-lg border border-gray-200 text-sm text-gray-600 hover:bg-gray-50 transition"
              >
                Cancel
              </button>
              <button
                onClick={handleDelete}
                className="flex-1 px-4 py-2 rounded-lg bg-red-500 text-white text-sm font-semibold hover:bg-red-600 transition"
              >
                Yes, Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminUsers;