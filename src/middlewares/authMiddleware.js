import jwt from 'jsonwebtoken';
import User from '../api/user/user.model.js';
import dotenv from 'dotenv';

dotenv.config();

export const authMiddleware = async (req, res, next) => {
  try {
    let token;

    // 1️⃣ Extract token from Authorization header
    if (
      req.headers.authorization &&
      req.headers.authorization.startsWith('Bearer ')
    ) {
      token = req.headers.authorization.split(' ')[1];
    }

    // 2️⃣ Token not found
    if (!token) {
      return res.status(401).json({
        success: false,
        message: 'Token not found',
      });
    }

    // 3️⃣ Verify token
    let decoded;
    try {
      decoded = jwt.verify(token, process.env.JWT_ACCESS_SECRET);
    } catch (error) {
      if (error.name === 'TokenExpiredError') {
        return res.status(401).json({
          success: false,
          message: 'Access token expired',
        });
      }

      return res.status(401).json({
        success: false,
        message: 'Invalid access token',
      });
    }

    // 4️⃣ Fetch user
    const user = await User.findById(decoded.userId).select('-password');

    if (!user || user.isDeleted) {
      return res.status(404).json({
        success: false,
        message: 'User not found or deleted',
      });
    }

    // 5️⃣ Attach user to request
    req.user = user;
    next();
  } catch (error) {
    console.error('Auth middleware error:', error.message);
    return res.status(401).json({
      success: false,
      message: 'Authentication failed',
    });
  }
};

export default authMiddleware;
