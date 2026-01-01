const express = require('express');
const router = express.Router();
const {
  generateQR,
  verifyVisitor,
  getUserVisitors
} = require('../controllers/visitorController');
const { protect } = require('../middleware/auth');

router.post('/generate', protect, generateQR);
router.post('/verify', protect, verifyVisitor);
router.get('/user', protect, getUserVisitors);

module.exports = router;
