const express = require('express');
const router = express.Router();
const multer = require('multer');
const athleteController = require('../controllers/athleteController');

// Configure multer to handle both files and fields
const upload = multer({
  storage: multer.memoryStorage(),
  limits: {
    fileSize: 5 * 1024 * 1024, // 5MB
    fieldSize: 10 * 1024 * 1024 // 10MB for fields
  }
});

// Routes
router.post('/register', athleteController.registerAthlete);
router.get('/', athleteController.getAthletes);
router.get('/search', athleteController.getAthletes);
router.get('/:id', athleteController.getAthleteById);
router.get('/wallet/:walletAddress', athleteController.getAthleteByWallet);
router.put('/:id', athleteController.updateAthlete);
router.put('/:id/revenue', athleteController.updateRevenue);
router.put('/:id/verify', athleteController.verifyAthlete);

module.exports = router;
