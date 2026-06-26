import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import API from '../../api/axios';

export const fetchDashboardStats = createAsyncThunk('admin/stats', async (_, thunkAPI) => {
  try {
    const res = await API.get('/admin/stats');
    return res.data;
  } catch (err) {
    return thunkAPI.rejectWithValue(err.response.data.message);
  }
});

export const fetchSalesChart = createAsyncThunk('admin/salesChart', async (_, thunkAPI) => {
  try {
    const res = await API.get('/admin/sales-chart');
    return res.data;
  } catch (err) {
    return thunkAPI.rejectWithValue(err.response.data.message);
  }
});

export const fetchAllUsers = createAsyncThunk('admin/users', async (_, thunkAPI) => {
  try {
    const res = await API.get('/admin/users');
    return res.data;
  } catch (err) {
    return thunkAPI.rejectWithValue(err.response.data.message);
  }
});

export const deleteUser = createAsyncThunk('admin/deleteUser', async (id, thunkAPI) => {
  try {
    await API.delete(`/admin/users/${id}`);
    return id;
  } catch (err) {
    return thunkAPI.rejectWithValue(err.response.data.message);
  }
});

export const updateUserRole = createAsyncThunk('admin/updateRole', async (id, thunkAPI) => {
  try {
    const res = await API.put(`/admin/users/${id}/role`);
    return res.data;
  } catch (err) {
    return thunkAPI.rejectWithValue(err.response.data.message);
  }
});

export const updateOrderStatus = createAsyncThunk(
  'admin/updateOrderStatus',
  async ({ id, status }, thunkAPI) => {
    try {
      const res = await API.put(`/orders/${id}/status`, { status });
      return res.data;
    } catch (err) {
      return thunkAPI.rejectWithValue(err.response.data.message);
    }
  }
);

export const fetchAllOrders = createAsyncThunk('orders/fetchAll', async (_, thunkAPI) => {
  try {
    const res = await API.get('/orders');
    return res.data;
  } catch (err) {
    return thunkAPI.rejectWithValue(err.response.data.message);
  }
});

const adminSlice = createSlice({
  name: 'admin',
  initialState: {
    stats: null,
    salesChart: [],
    users: [],
    orders: [],
    loading: false,
    error: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchDashboardStats.fulfilled, (state, action) => { state.stats = action.payload; })
      .addCase(fetchSalesChart.fulfilled, (state, action) => { state.salesChart = action.payload; })
      .addCase(fetchAllUsers.fulfilled, (state, action) => { state.users = action.payload; })
      .addCase(deleteUser.fulfilled, (state, action) => {
        state.users = state.users.filter((u) => u._id !== action.payload);
      })
      .addCase(updateUserRole.fulfilled, (state, action) => {
        const idx = state.users.findIndex((u) => u._id === action.payload._id);
        if (idx !== -1) state.users[idx] = action.payload;
      })
      .addCase(fetchAllOrders.fulfilled, (state, action)=>{ state.orders = action.payload });
  },
});

export default adminSlice.reducer;