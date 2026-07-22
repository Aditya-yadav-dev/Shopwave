import User from '../models/userModel.js';
import generateToken from '../utils/generateToken.js';

// @desc   Register new user
// @route  POST /api/auth/register
export const registerUser = async (req, res) => {
  const { name, email, password, adminCode } = req.body;
//  console.log('Registering user:', { name, email, password });
  const userExists = await User.findOne({ email });
  // console.log('User exists:', userExists);
  if (userExists) {
    res.status(400);
    throw new Error('User already exists');
  }
  // console.log('Creating user:', { name, email, password });
  if(adminCode){
    if(adminCode !== process.env.ADMIN_SECRET_CODE){
      res.status(400);
      throw new Error('Invalid admin code');
    }
  }
     const role = adminCode && adminCode === process.env.ADMIN_SECRET_CODE ? 'admin' : 'customer';

    const user = await User.create({ name, email, password, role });

  generateToken(res, user._id);

  res.status(201).json({
    _id: user._id,
    name: user.name,
    email: user.email,
    role: user.role,
  });
};

// @desc   Login user
// @route  POST /api/auth/login
export const loginUser = async (req, res) => {
  const { email, password } = req.body;

  const user = await User.findOne({ email });

  if (user && (await user.matchPassword(password))) {
    generateToken(res, user._id);
    res.json({
      _id: user._id,
      name: user.name,
      email: user.email,
      role: user.role,
    });
  } else {
    res.status(401);
    throw new Error('Invalid email or password');
  }
};

// @desc   Logout user
// @route  POST /api/auth/logout
export const logoutUser = (req, res) => {
   res.clearCookie("jwt", {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: process.env.NODE_ENV === "production" ? "none" : "lax",
  });
  res.json({ message: 'Logged out successfully' });
};

// @desc   Get logged in user profile
// @route  GET /api/auth/profile
export const getUserProfile = async (req, res) => {
  const user = await User.findById(req.user._id).select('-password');
  if (user) {
    res.json(user);
  } else {
    res.status(404);
    throw new Error('User not found');
  }
};


// @desc   Handle Google OAuth callback — set JWT cookie and redirect to frontend
// @route  GET /api/auth/google/callback (called by Passport after Google auth)
export const googleCallback = async (req, res) => {
  try {
    // req.user is set by Passport after successful Google auth
    generateToken(res, req.user._id);

    // Redirect to frontend with success
    res.redirect(`${process.env.CLIENT_URL}/oauth-success`);
  } catch (error) {
    res.redirect(`${process.env.CLIENT_URL}/login?error=oauth_failed`);
  }
};