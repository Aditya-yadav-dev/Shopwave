import express from 'express';
import {
  getDashboardStats,
  getSalesChart,
  getAllUsers,
  deleteUser,
  updateUserRole,
} from '../controllers/adminController.js';
import { protect, adminOnly } from '../middleware/authMiddleware.js';

const router = express.Router();

// All admin routes are protected
router.use(protect, adminOnly);

router.get('/stats', getDashboardStats);
router.get('/sales-chart', getSalesChart);
router.get('/users', getAllUsers);
router.delete('/users/:id', deleteUser);
router.put('/users/:id/role', updateUserRole);

export default router;