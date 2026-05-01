const Athlete = require('../models/Athlete');
const { uploadToIPFS } = require('../utils/ipfs');
const { deployAthleteToken } = require('../utils/blockchain');
const Joi = require('joi');

// Validation schemas
const registerSchema = Joi.object({
  name: Joi.string().min(2).max(100).required(),
  email: Joi.string().email().required(),
  walletAddress: Joi.string().pattern(/^0x[a-fA-F0-9]{40}$/).required(),
  sport: Joi.string().min(2).max(50).required(),
  bio: Joi.string().min(10).max(500).required(),
  tokenSymbol: Joi.string().pattern(/^[A-Z]{2,6}$/).required(),
  tokenPrice: Joi.number().positive().required()
});

// Register new athlete
const registerAthlete = async (req, res) => {
  try {
    console.log('=== DEBUG INFO ===');
    console.log('Content-Type:', req.get('Content-Type'));
    console.log('Request body keys:', Object.keys(req.body));
    console.log('Request body:', req.body);
    console.log('Request file:', req.file);
    console.log('==================');
    
    // Validate input
    const { error, value } = registerSchema.validate(req.body);
    if (error) {
      console.log('Validation error:', error.details[0]);
      return res.status(400).json({
        success: false,
        message: 'Validation error',
        error: error.details[0].message
      });
    }

    const { name, email, walletAddress, sport, bio, tokenSymbol, tokenPrice } = value;

    // Check if athlete already exists
    const existingAthlete = await Athlete.findByWalletAddress(walletAddress);
    if (existingAthlete) {
      return res.status(400).json({
        success: false,
        message: 'Athlete with this wallet address already exists'
      });
    }

    // Create athlete record
    const athleteData = {
      name,
      email,
      walletAddress: walletAddress.toLowerCase(),
      sport,
      bio,
      imageUrl: null, // No image for now
      tokenContractAddress: null,
      tokenSymbol,
      totalRevenue: '0',
      tokenPrice: tokenPrice.toString(),
      isVerified: false
    };

    const athlete = await Athlete.create(athleteData);

    res.status(201).json({
      success: true,
      message: 'Athlete registered successfully',
      data: athlete
    });
  } catch (error) {
    console.error('Register athlete error:', error);
    res.status(500).json({
      success: false,
      message: 'Internal server error',
      error: error.message
    });
  }
};

// Get all athletes
const getAthletes = async (req, res) => {
  try {
    const { limit = 20, offset = 0, search } = req.query;
    
    let athletes;
    if (search) {
      athletes = await Athlete.search(search, parseInt(limit));
    } else {
      athletes = await Athlete.findAll(parseInt(limit), parseInt(offset));
    }

    res.status(200).json({
      success: true,
      data: athletes,
      count: athletes.length
    });
  } catch (error) {
    console.error('Get athletes error:', error);
    res.status(500).json({
      success: false,
      message: 'Internal server error',
      error: error.message
    });
  }
};

// Get athlete by ID
const getAthleteById = async (req, res) => {
  try {
    const { id } = req.params;
    
    const athlete = await Athlete.findById(id);
    if (!athlete) {
      return res.status(404).json({
        success: false,
        message: 'Athlete not found'
      });
    }

    res.status(200).json({
      success: true,
      data: athlete
    });
  } catch (error) {
    console.error('Get athlete by ID error:', error);
    res.status(500).json({
      success: false,
      message: 'Internal server error',
      error: error.message
    });
  }
};

// Get athlete by wallet address
const getAthleteByWallet = async (req, res) => {
  try {
    const { walletAddress } = req.params;
    
    const athlete = await Athlete.findByWalletAddress(walletAddress);
    if (!athlete) {
      return res.status(404).json({
        success: false,
        message: 'Athlete not found'
      });
    }

    res.status(200).json({
      success: true,
      data: athlete
    });
  } catch (error) {
    console.error('Get athlete by wallet error:', error);
    res.status(500).json({
      success: false,
      message: 'Internal server error',
      error: error.message
    });
  }
};

// Update athlete profile
const updateAthlete = async (req, res) => {
  try {
    const { id } = req.params;
    const updateData = req.body;
    
    // Remove sensitive fields
    delete updateData.walletAddress;
    delete updateData.tokenContractAddress;
    
    const athlete = await Athlete.update(id, updateData);
    
    res.status(200).json({
      success: true,
      message: 'Athlete updated successfully',
      data: athlete
    });
  } catch (error) {
    console.error('Update athlete error:', error);
    res.status(500).json({
      success: false,
      message: 'Internal server error',
      error: error.message
    });
  }
};

// Update athlete revenue
const updateRevenue = async (req, res) => {
  try {
    const { id } = req.params;
    const { amount } = req.body;
    
    if (!amount || parseFloat(amount) <= 0) {
      return res.status(400).json({
        success: false,
        message: 'Invalid amount'
      });
    }
    
    const athlete = await Athlete.updateRevenue(id, amount);
    
    res.status(200).json({
      success: true,
      message: 'Revenue updated successfully',
      data: athlete
    });
  } catch (error) {
    console.error('Update revenue error:', error);
    res.status(500).json({
      success: false,
      message: 'Internal server error',
      error: error.message
    });
  }
};

// Verify athlete
const verifyAthlete = async (req, res) => {
  try {
    const { id } = req.params;
    
    const athlete = await Athlete.update(id, { isVerified: true });
    
    res.status(200).json({
      success: true,
      message: 'Athlete verified successfully',
      data: athlete
    });
  } catch (error) {
    console.error('Verify athlete error:', error);
    res.status(500).json({
      success: false,
      message: 'Internal server error',
      error: error.message
    });
  }
};

module.exports = {
  registerAthlete,
  getAthletes,
  getAthleteById,
  getAthleteByWallet,
  updateAthlete,
  updateRevenue,
  verifyAthlete
};
