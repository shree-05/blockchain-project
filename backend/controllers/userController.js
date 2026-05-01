const User = require('../models/User');
const Athlete = require('../models/Athlete');
const { buyTokens, sellTokens } = require('../utils/blockchain');
const Joi = require('joi');

// Validation schemas
const investSchema = Joi.object({
  walletAddress: Joi.string().pattern(/^0x[a-fA-F0-9]{40}$/).required(),
  athleteId: Joi.string().required(),
  tokenAmount: Joi.number().positive().required(),
  ethAmount: Joi.number().positive().required()
});

// Create or get user
const getOrCreateUser = async (req, res) => {
  try {
    const { walletAddress } = req.body;
    
    if (!walletAddress || !/^0x[a-fA-F0-9]{40}$/.test(walletAddress)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid wallet address'
      });
    }
    
    const user = await User.findOrCreate(walletAddress);
    
    res.status(200).json({
      success: true,
      data: user
    });
  } catch (error) {
    console.error('Get or create user error:', error);
    res.status(500).json({
      success: false,
      message: 'Internal server error',
      error: error.message
    });
  }
};

// Get user by wallet address
const getUserByWallet = async (req, res) => {
  try {
    const { walletAddress } = req.params;
    
    const user = await User.findByWalletAddress(walletAddress);
    if (!user) {
      return res.status(404).json({
        success: false,
        message: 'User not found'
      });
    }

    res.status(200).json({
      success: true,
      data: user
    });
  } catch (error) {
    console.error('Get user by wallet error:', error);
    res.status(500).json({
      success: false,
      message: 'Internal server error',
      error: error.message
    });
  }
};

// Invest in athlete tokens
const invest = async (req, res) => {
  try {
    // Validate input
    const { error, value } = investSchema.validate(req.body);
    if (error) {
      return res.status(400).json({
        success: false,
        message: 'Validation error',
        error: error.details[0].message
      });
    }

    const { walletAddress, athleteId, tokenAmount, ethAmount } = value;

    // Get athlete details
    const athlete = await Athlete.findById(athleteId);
    if (!athlete) {
      return res.status(404).json({
        success: false,
        message: 'Athlete not found'
      });
    }

    // Get or create user
    const user = await User.findOrCreate(walletAddress);

    // Execute blockchain transaction
    let transactionHash = null;
    try {
      transactionHash = await buyTokens(
        athlete.tokenContractAddress,
        walletAddress,
        tokenAmount,
        ethAmount
      );
    } catch (blockchainError) {
      console.error('Blockchain transaction error:', blockchainError);
      return res.status(400).json({
        success: false,
        message: 'Blockchain transaction failed',
        error: blockchainError.message
      });
    }

    // Record investment in database
    const investment = {
      athleteId,
      athleteName: athlete.name,
      tokenSymbol: athlete.tokenSymbol,
      tokenAmount: tokenAmount.toString(),
      ethAmount: ethAmount.toString(),
      value: ethAmount.toString(),
      transactionHash,
      type: 'buy'
    };

    await User.addInvestment(user.id, investment);

    // Update athlete revenue
    await Athlete.updateRevenue(athleteId, ethAmount.toString());

    res.status(200).json({
      success: true,
      message: 'Investment successful',
      data: {
        transactionHash,
        investment
      }
    });
  } catch (error) {
    console.error('Invest error:', error);
    res.status(500).json({
      success: false,
      message: 'Internal server error',
      error: error.message
    });
  }
};

// Handle token selling
const handleSellTokens = async (req, res) => {
  try {
    const { walletAddress, athleteId, tokenAmount } = req.body;

    // Validate input
    const sellSchema = Joi.object({
      walletAddress: Joi.string().pattern(/^0x[a-fA-F0-9]{40}$/).required(),
      athleteId: Joi.string().required(),
      tokenAmount: Joi.number().positive().required()
    });

    const { error, value } = sellSchema.validate(req.body);
    if (error) {
      return res.status(400).json({
        success: false,
        message: 'Validation error',
        error: error.details[0].message
      });
    }

    // Get athlete details
    const athlete = await Athlete.findById(athleteId);
    if (!athlete) {
      return res.status(404).json({
        success: false,
        message: 'Athlete not found'
      });
    }

    // Get user
    const user = await User.findByWalletAddress(walletAddress);
    if (!user) {
      return res.status(404).json({
        success: false,
        message: 'User not found'
      });
    }

    // Execute blockchain transaction
    let transactionHash = null;
    try {
      transactionHash = await sellTokens(
        athlete.tokenContractAddress,
        walletAddress,
        tokenAmount
      );
    } catch (blockchainError) {
      console.error('Blockchain transaction error:', blockchainError);
      return res.status(400).json({
        success: false,
        message: 'Blockchain transaction failed',
        error: blockchainError.message
      });
    }

    // Record sale in database
    const ethAmount = (tokenAmount * parseFloat(athlete.tokenPrice)).toString();
    const investment = {
      athleteId,
      athleteName: athlete.name,
      tokenSymbol: athlete.tokenSymbol,
      tokenAmount: (-tokenAmount).toString(), // Negative for sell
      ethAmount,
      value: ethAmount,
      transactionHash,
      type: 'sell'
    };

    await User.addInvestment(user.id, investment);

    res.status(200).json({
      success: true,
      message: 'Tokens sold successfully',
      data: {
        transactionHash,
        investment
      }
    });
  } catch (error) {
    console.error('Sell tokens error:', error);
    res.status(500).json({
      success: false,
      message: 'Internal server error',
      error: error.message
    });
  }
};

// Get user portfolio
const getPortfolio = async (req, res) => {
  try {
    const { walletAddress } = req.params;
    
    const user = await User.findByWalletAddress(walletAddress);
    if (!user) {
      return res.status(404).json({
        success: false,
        message: 'User not found'
      });
    }

    const portfolio = await User.getPortfolioSummary(user.id);

    res.status(200).json({
      success: true,
      data: {
        user,
        portfolio
      }
    });
  } catch (error) {
    console.error('Get portfolio error:', error);
    res.status(500).json({
      success: false,
      message: 'Internal server error',
      error: error.message
    });
  }
};

// Get user investment history
const getInvestmentHistory = async (req, res) => {
  try {
    const { walletAddress } = req.params;
    
    const user = await User.findByWalletAddress(walletAddress);
    if (!user) {
      return res.status(404).json({
        success: false,
        message: 'User not found'
      });
    }

    const investments = await User.getInvestments(user.id);

    res.status(200).json({
      success: true,
      data: investments
    });
  } catch (error) {
    console.error('Get investment history error:', error);
    res.status(500).json({
      success: false,
      message: 'Internal server error',
      error: error.message
    });
  }
};

module.exports = {
  getOrCreateUser,
  getUserByWallet,
  invest,
  handleSellTokens,
  getPortfolio,
  getInvestmentHistory
};
