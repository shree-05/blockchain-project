const express = require('express');
const router = express.Router();
const userController = require('../controllers/userController');

// Routes
router.post('/get-or-create', userController.getOrCreateUser);
router.get('/wallet/:walletAddress', userController.getUserByWallet);
router.post('/invest', userController.invest);
router.post('/sell', userController.handleSellTokens);
router.get('/portfolio/:walletAddress', userController.getPortfolio);
router.get('/history/:walletAddress', userController.getInvestmentHistory);

module.exports = router;
