const jwt = require('jsonwebtoken');

// Middleware to verify JWT token
const verifyToken = (req, res, next) => {
  const token = req.header('Authorization')?.replace('Bearer ', '');
  
  if (!token) {
    return res.status(401).json({
      success: false,
      message: 'Access denied. No token provided.'
    });
  }
  
  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = decoded;
    next();
  } catch (error) {
    res.status(401).json({
      success: false,
      message: 'Invalid token.'
    });
  }
};

// Middleware to verify wallet address
const verifyWallet = (req, res, next) => {
  const { walletAddress } = req.body;
  
  if (!walletAddress || !/^0x[a-fA-F0-9]{40}$/.test(walletAddress)) {
    return res.status(400).json({
      success: false,
      message: 'Invalid wallet address format.'
    });
  }
  
  // Normalize wallet address to lowercase
  req.body.walletAddress = walletAddress.toLowerCase();
  next();
};

// Middleware to check if user is athlete
const isAthlete = async (req, res, next) => {
  try {
    const Athlete = require('../models/Athlete');
    const athlete = await Athlete.findByWalletAddress(req.user.walletAddress);
    
    if (!athlete) {
      return res.status(403).json({
        success: false,
        message: 'Access denied. User is not an athlete.'
      });
    }
    
    req.athlete = athlete;
    next();
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Server error.',
      error: error.message
    });
  }
};

// Middleware to check if user is admin
const isAdmin = (req, res, next) => {
  if (req.user.role !== 'admin') {
    return res.status(403).json({
      success: false,
      message: 'Access denied. Admin privileges required.'
    });
  }
  next();
};

module.exports = {
  verifyToken,
  verifyWallet,
  isAthlete,
  isAdmin
};
