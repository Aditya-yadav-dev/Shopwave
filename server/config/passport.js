import passport from 'passport';
import { Strategy as GoogleStrategy } from 'passport-google-oauth20';
import User from '../models/userModel.js';
import dotenv from 'dotenv';
dotenv.config();

passport.use(
  new GoogleStrategy(
    {
      clientID: process.env.GOOGLE_CLIENT_ID,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET,
      callbackURL: process.env.GOOGLE_CALLBACK_URL,
    },
    async (accessToken, refreshToken, profile, done) => {
      try {
        // console.log('Google profile:', profile);
        // console.log('Access Token:', accessToken);
        // console.log('Refresh Token:', refreshToken);
        const email = profile.emails[0].value;
        const avatar = profile.photos[0]?.value || '';

        // Check if user already exists (by googleId OR email)
        let user = await User.findOne({ googleId: profile.id });

        if (!user) {
          // Check if account exists with same email (local auth user)
          user = await User.findOne({ email });

          if (user) {
            // Link Google to existing local account
            user.googleId = profile.id;
            user.authProvider = 'google';
            if (!user.avatar) user.avatar = avatar;
            await user.save();
          } else {
            // Brand new user — create account
            user = await User.create({
              name: profile.displayName,
              email,
              avatar,
              googleId: profile.id,
              authProvider: 'google',
            });
          }
        }

        return done(null, user);
      } catch (error) {
        return done(error, null);
      }
    }
  )
);

// Minimal serialize — we only need the user ID in session momentarily
passport.serializeUser((user, done) => done(null, user._id));
passport.deserializeUser(async (id, done) => {
  try {
    const user = await User.findById(id).select('-password');
    done(null, user);
  } catch (err) {
    done(err, null);
  }
});

export default passport;