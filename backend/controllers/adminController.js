// backend/controllers/adminController.js
const User = require('../models/User');
const Product = require('../models/Product');
const Report = require('../models/Report');

// GET /api/admin/users
exports.getAllUsers = async (req, res) => {
  try {
    const users = await User.find().select('-password').sort({ createdAt: -1 });
    res.json({ users });
  } catch (err) {
    console.error('AdminGetAllUsers error:', err);
    res.status(500).json({ message: 'Server error.' });
  }
};

// PATCH /api/admin/users/:id/suspend
exports.suspendUser = async (req, res) => {
  try {
    const user = await User.findById(req.params.id);
    if (!user) return res.status(404).json({ message: 'User not found.' });
    user.isVerified = false;
    await user.save();
    res.json({ message: 'User suspended.', user: { _id: user._id, name: user.name, isVerified: user.isVerified } });
  } catch (err) {
    console.error('SuspendUser error:', err);
    res.status(500).json({ message: 'Server error.' });
  }
};

// GET /api/admin/listings
exports.getAllListings = async (req, res) => {
  try {
    const products = await Product.find()
      .populate('seller', 'name email')
      .sort({ createdAt: -1 });
    res.json({ products });
  } catch (err) {
    console.error('AdminGetAllListings error:', err);
    res.status(500).json({ message: 'Server error.' });
  }
};

// DELETE /api/admin/listings/:id
exports.deleteListing = async (req, res) => {
  try {
    const product = await Product.findByIdAndDelete(req.params.id);
    if (!product) return res.status(404).json({ message: 'Product not found.' });
    res.json({ message: 'Listing deleted.' });
  } catch (err) {
    console.error('AdminDeleteListing error:', err);
    res.status(500).json({ message: 'Server error.' });
  }
};

// GET /api/admin/reports
exports.getReports = async (req, res) => {
  try {
    const reports = await Report.find()
      .populate('reportedBy', 'name email')
      .populate('product', 'title images status')
      .sort({ createdAt: -1 });
    res.json({ reports });
  } catch (err) {
    console.error('AdminGetReports error:', err);
    res.status(500).json({ message: 'Server error.' });
  }
};

// PATCH /api/admin/reports/:id
exports.updateReportStatus = async (req, res) => {
  try {
    const { status } = req.body;
    if (!['PENDING', 'REVIEWED', 'RESOLVED'].includes(status)) {
      return res.status(400).json({ message: 'Invalid status.' });
    }
    const report = await Report.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true }
    )
      .populate('reportedBy', 'name email')
      .populate('product', 'title images');
    if (!report) return res.status(404).json({ message: 'Report not found.' });
    res.json({ report });
  } catch (err) {
    console.error('UpdateReportStatus error:', err);
    res.status(500).json({ message: 'Server error.' });
  }
};

// GET /api/admin/stats
exports.getDashboardStats = async (req, res) => {
  try {
    const [totalUsers, totalProducts, activeListings, soldListings, pendingReports] =
      await Promise.all([
        User.countDocuments(),
        Product.countDocuments(),
        Product.countDocuments({ status: 'AVAILABLE' }),
        Product.countDocuments({ status: 'SOLD' }),
        Report.countDocuments({ status: 'PENDING' }),
      ]);

    res.json({ totalUsers, totalProducts, activeListings, soldListings, pendingReports });
  } catch (err) {
    console.error('DashboardStats error:', err);
    res.status(500).json({ message: 'Server error.' });
  }
};
