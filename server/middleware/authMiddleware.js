import jwt from 'jsonwebtoken';
import User from '../models/userModel.js';

// Protect routes — checks JWT cookie
export const protect = async (req, res, next) => {
  const token = req.cookies.jwt;
  // console.log('JWT Token:', token);

  if (!token) {
    res.status(401);
    throw new Error('Not authorized, no token');
  }

  try {
    // console.log("jwt secret is:",process.env.JWT_SECRET);
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    // console.log("decode is:",decoded);
    req.user = await User.findById(decoded.id).select('-password');
    next();
  } catch (error) {
    res.status(401);
    throw new Error('Not authorized, token failed');
  }
};

// Admin-only route guard
export const adminOnly = (req, res, next) => {
  // console.log('Checking admin access for user:', req.user ? req.user.email : 'No user found');
  if (req.user && req.user.role === 'admin') {
    // console.log('Admin access granted for user:', req.user.email);
    next();
  } else {
    res.status(403);
    throw new Error('Not authorized as admin');
  }
};