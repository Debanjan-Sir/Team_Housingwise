// backend/routes/conversation.js
const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const {
  getOrCreateConversation,
  sendMessage,
  getMyConversations,
} = require('../controllers/conversationController');

router.get('/', auth, getMyConversations);
router.post('/', auth, getOrCreateConversation);
router.post('/:id/message', auth, sendMessage);

module.exports = router;

