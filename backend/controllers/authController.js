const User = require('../models/User');
const jwt = require('jsonwebtoken');
const AppError = require('../utils/appError');
const bcrypt = require('bcrypt');
const saltRounds = 10;
const crypto = require('crypto');

const signToken = id => {
  // Get JWT_SECRET from environment variables
  const secret = process.env.JWT_SECRET;

  // Check if JWT_SECRET is defined
  if (!secret || secret.trim() === '') {
    console.error('JWT_SECRET is not defined or empty in environment variables');
    console.error('Current environment variables:', Object.keys(process.env).join(', '));

    // Use a default secret for development only (not recommended for production)
    const defaultSecret = '4a7d1ed414474e4033ac29ccb8653d9b0d8d704e80660246b90e4abb962866a1';
    console.log('Using default secret for development');

    return jwt.sign({ id }, defaultSecret, {
      expiresIn: process.env.JWT_EXPIRES_IN || '1h'
    });
  }

  console.log('Using JWT_SECRET:', secret.substring(0, 10) + '...');

  return jwt.sign({ id }, secret, {
    expiresIn: process.env.JWT_EXPIRES_IN || '1h'
  });
};

// authController.js
exports.register = async (req, res) => {
  try {
    const { username, password, email, mobile, dob } = req.body;
    const existingEmail = await User.findOne({ email });
    if (existingEmail) {
      // Warn but allow registration
      console.warn(`Duplicate email registration attempt: ${email}`);
      // Continue with registration anyway
    }
    console.log('Received registration:', { username, email, mobile, dob });

    // Validate input
    const errors = {};
    if (!username) errors.username = 'Username required';
    if (!password) errors.password = 'Password required';
    if (!email) errors.email = 'Email required';
    if (!mobile) errors.mobile = 'Mobile required';
    if (!dob) errors.dob = 'Date of birth required';

    if (Object.keys(errors).length > 0) {
      return res.status(400).json({
        success: false,
        message: 'Validation failed',
        errors
      });
    }

    // Check for existing user

    const existingUser = await User.findOne({ username });
    if (existingUser) {
      return res.status(400).json({
        success: false,
        error: 'Username already taken'
      });
    }

    // Create new user
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(req.body.password, salt);
    console.log('Hashed password being stored:', hashedPassword);

    const user = new User({
      username,
      password: hashedPassword,
      email,
      mobile,
      dob: new Date(dob)
    });

    await user.save();

    // Generate token
    try {
      const token = signToken(user._id);

      return res.status(201).json({
        success: true,
        token,
        user: {
          id: user._id,
          username: user.username
        }
      });
    } catch (tokenError) {
      console.error('Token generation error:', tokenError);

      // Still return success for user creation, but without token
      return res.status(201).json({
        success: true,
        tokenError: 'Failed to generate authentication token. Please log in.',
        user: {
          id: user._id,
          username: user.username
        }
      });
    }

  } catch (error) {
    console.error('Registration error:', error);
    return res.status(500).json({
      success: false,
      message: 'Registration failed',
      error: error.message
    });
  }
};

exports.login = async (req, res) => {
  try {
    const { username, password } = req.body;

    // Enhanced logging
    console.log('Login attempt for:', username);
    
    // Find user
    const user = await User.findOne({ username });
    if (!user) {
      console.log('User not found in database');
      return res.status(401).json({ error: 'Invalid credentials' });
    }

    // Verify password comparison
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      console.log('Password does not match');
      return res.status(401).json({ error: 'Invalid credentials' });
    }

    // Successful login
    try {
      const token = signToken(user._id);

      return res.json({
        success: true,
        token,
        user: { id: user._id, username: user.username }
      });
    } catch (tokenError) {
      console.error('Token generation error during login:', tokenError);
      return res.status(500).json({
        success: false,
        error: 'Authentication error. Please try again.'
      });
    }

  } catch (error) {
    console.error('Login process error:', error);
    return res.status(500).json({ error: 'Login failed' });
  }
};

exports.updateProfile = async (req, res) => {
  try {
    // Filter out fields that shouldn't be updated
    const filteredBody = {};
    if (req.body.username) filteredBody.username = req.body.username;
    if (req.body.email) filteredBody.email = req.body.email;
    if (req.body.mobile) filteredBody.mobile = req.body.mobile;
    if (req.body.dob) filteredBody.dob = new Date(req.body.dob);
    if (req.body.profilePic) filteredBody.profilePic = req.body.profilePic;

    // Get user ID from the request
    const userId = req.user._id;
    console.log('Updating profile for user:', userId);
    
    // Check if username is being updated and is already taken
    if (filteredBody.username) {
      const existingUser = await User.findOne({
        username: filteredBody.username,
        _id: { $ne: userId } // Exclude current user
      });

      if (existingUser) {
        return res.status(400).json({
          success: false,
          error: 'Username already taken'
        });
      }
    }

    // Check if email is being updated and is already taken
    if (filteredBody.email) {
      const existingEmail = await User.findOne({
        email: filteredBody.email,
        _id: { $ne: userId } // Exclude current user
      });

      // if (existingEmail) {
      //   return res.status(400).json({
      //     success: false,
      //     error: 'Email already in use'
      //   });
      // }
    }

    // Update user
    const updatedUser = await User.findByIdAndUpdate(
      userId,
      filteredBody,
      { new: true, runValidators: true }
    ).select('-password');
    
    if (!updatedUser) {
      return res.status(404).json({
        success: false,
        error: 'User not found'
      });
    }

    res.status(200).json({
      success: true,
      message: 'Profile updated successfully',
      data: {
        user: updatedUser
      }
    });
  } catch (error) {
    console.error('Profile update error:', error);
    res.status(500).json({
      success: false,
      error: error.message || 'Failed to update profile'
    });
  }
};

exports.changePassword = async (req, res) => {
  try {
    const { currentPassword, newPassword } = req.body;

    // Validate input
    if (!currentPassword || !newPassword) {
      return res.status(400).json({
        success: false,
        error: 'Both current password and new password are required'
      });
    }

    // Validate new password length
    if (newPassword.length < 6) {
      return res.status(400).json({
        success: false,
        error: 'New password must be at least 6 characters long'
      });
    }

    // Get user ID from the request
    const userId = req.user._id;
    console.log('Changing password for user:', userId);

    // Find user with password
    const user = await User.findById(userId);
    if (!user) {
      return res.status(404).json({
        success: false,
        error: 'User not found'
      });
    }

    // Verify current password
    const isMatch = await bcrypt.compare(currentPassword, user.password);
    if (!isMatch) {
      return res.status(401).json({
        success: false,
        error: 'Current password is incorrect'
      });
    }

    // Hash new password
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(newPassword, salt);

    // Update user's password
    user.password = hashedPassword;
    await user.save();

    res.status(200).json({
      success: true,
      message: 'Password changed successfully'
    });
  } catch (error) {
    console.error('Password change error:', error);
    res.status(500).json({
      success: false,
      error: error.message || 'Failed to change password'
    });
  }
};