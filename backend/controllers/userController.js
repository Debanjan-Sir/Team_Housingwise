// backend/controllers/userController.js
const User = require('../models/User');

// GET /api/users/:id
exports.getUserProfile = async (req, res) => {
  try {
    const user = await User.findById(req.params.id).select('-password');
    if (!user) return res.status(404).json({ message: 'User not found.' });
    res.json({ user });
  } catch (err) {
    console.error('GetUserProfile error:', err);
    res.status(500).json({ message: 'Server error.' });
  }
};

// PUT /api/users/profile
exports.updateProfile = async (req, res) => {
  try {
    const { name, branch, year, hostel, phone } = req.body;
    const user = await User.findById(req.userId);
    if (!user) return res.status(404).json({ message: 'User not found.' });

    if (name) user.name = name;
    if (branch) user.branch = branch;
    if (year) user.year = year;
    if (hostel !== undefined) user.hostel = hostel;
    if (phone !== undefined) user.phone = phone;

    await user.save();

    res.json({
      user: {
        _id: user._id,
        name: user.name,
        email: user.email,
        branch: user.branch,
        year: user.year,
        hostel: user.hostel,
        phone: user.phone,
        role: user.role,
        isVerified: user.isVerified,
        createdAt: user.createdAt,
      },
    });
  } catch (err) {
    console.error('UpdateProfile error:', err);
    res.status(500).json({ message: 'Server error updating profile.' });
  }
};
