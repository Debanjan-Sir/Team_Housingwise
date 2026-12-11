// backend/controllers/conversationController.js
const Conversation = require('../models/Conversation');

// POST /api/conversations
exports.getOrCreateConversation = async (req, res) => {
  try {
    const { sellerId, productId } = req.body;
    if (!sellerId || !productId) {
      return res.status(400).json({ message: 'sellerId and productId are required.' });
    }

    let conversation = await Conversation.findOne({
      buyer: req.userId,
      seller: sellerId,
      product: productId,
    })
      .populate('buyer', 'name email')
      .populate('seller', 'name email')
      .populate('product', 'title images sellingPrice');

    if (!conversation) {
      conversation = await Conversation.create({
        buyer: req.userId,
        seller: sellerId,
        product: productId,
        messages: [],
      });
      conversation = await conversation.populate([
        { path: 'buyer', select: 'name email' },
        { path: 'seller', select: 'name email' },
        { path: 'product', select: 'title images sellingPrice' },
      ]);
    }

    res.json({ conversation });
  } catch (err) {
    console.error('GetOrCreateConversation error:', err);
    res.status(500).json({ message: 'Server error.' });
  }
};

// POST /api/conversations/:id/message
exports.sendMessage = async (req, res) => {
  try {
    const conversation = await Conversation.findById(req.params.id);
    if (!conversation) return res.status(404).json({ message: 'Conversation not found.' });

    // Only buyer or seller can send messages
    const isBuyer = conversation.buyer.toString() === req.userId;
    const isSeller = conversation.seller.toString() === req.userId;
    if (!isBuyer && !isSeller) {
      return res.status(403).json({ message: 'You are not part of this conversation.' });
    }

    const { text } = req.body;
    if (!text || !text.trim()) {
      return res.status(400).json({ message: 'Message text is required.' });
    }

    conversation.messages.push({ sender: req.userId, text: text.trim() });
    await conversation.save();

    const populated = await conversation.populate([
      { path: 'buyer', select: 'name email' },
      { path: 'seller', select: 'name email' },
      { path: 'product', select: 'title images sellingPrice' },
      { path: 'messages.sender', select: 'name email' },
    ]);

    res.json({ conversation: populated });
  } catch (err) {
    console.error('SendMessage error:', err);
    res.status(500).json({ message: 'Server error.' });
  }
};

// GET /api/conversations
exports.getMyConversations = async (req, res) => {
  try {
    const conversations = await Conversation.find({
      $or: [{ buyer: req.userId }, { seller: req.userId }],
    })
      .populate('buyer', 'name email')
      .populate('seller', 'name email')
      .populate('product', 'title images sellingPrice status')
      .sort({ updatedAt: -1 });

    res.json({ conversations });
  } catch (err) {
    console.error('GetMyConversations error:', err);
    res.status(500).json({ message: 'Server error.' });
  }
};
