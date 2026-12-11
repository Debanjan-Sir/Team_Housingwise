// backend/controllers/wishlistController.js
const Wishlist = require('../models/Wishlist');

// GET /api/wishlist
exports.getWishlist = async (req, res) => {
  try {
    let wishlist = await Wishlist.findOne({ user: req.userId }).populate({
      path: 'products',
      populate: { path: 'seller', select: 'name email' },
    });
    if (!wishlist) {
      wishlist = { user: req.userId, products: [] };
    }
    res.json({ wishlist });
  } catch (err) {
    console.error('GetWishlist error:', err);
    res.status(500).json({ message: 'Server error.' });
  }
};

// POST /api/wishlist
exports.addToWishlist = async (req, res) => {
  try {
    const { productId } = req.body;
    if (!productId) return res.status(400).json({ message: 'productId is required.' });

    let wishlist = await Wishlist.findOne({ user: req.userId });
    if (!wishlist) {
      wishlist = await Wishlist.create({ user: req.userId, products: [productId] });
    } else {
      await Wishlist.findOneAndUpdate(
        { user: req.userId },
        { $addToSet: { products: productId } }
      );
    }

    const updated = await Wishlist.findOne({ user: req.userId }).populate({
      path: 'products',
      populate: { path: 'seller', select: 'name email' },
    });
    res.json({ wishlist: updated });
  } catch (err) {
    console.error('AddToWishlist error:', err);
    res.status(500).json({ message: 'Server error.' });
  }
};

// DELETE /api/wishlist/:productId
exports.removeFromWishlist = async (req, res) => {
  try {
    await Wishlist.findOneAndUpdate(
      { user: req.userId },
      { $pull: { products: req.params.productId } }
    );
    const updated = await Wishlist.findOne({ user: req.userId }).populate({
      path: 'products',
      populate: { path: 'seller', select: 'name email' },
    });
    res.json({ wishlist: updated || { user: req.userId, products: [] } });
  } catch (err) {
    console.error('RemoveFromWishlist error:', err);
    res.status(500).json({ message: 'Server error.' });
  }
};
