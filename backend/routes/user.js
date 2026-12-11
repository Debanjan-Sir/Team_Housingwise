// backend/routes/user.js
const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const { getUserProfile, updateProfile } = require('../controllers/userController');

router.get('/:id', getUserProfile);
router.put('/profile', auth, updateProfile);

module.exports = router;
