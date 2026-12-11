// backend/controllers/reportController.js
const Report = require('../models/Report');

// POST /api/reports
exports.createReport = async (req, res) => {
  try {
    const { productId, reason, description } = req.body;
    if (!productId || !reason) {
      return res.status(400).json({ message: 'productId and reason are required.' });
    }

    const report = await Report.create({
      reportedBy: req.userId,
      product: productId,
      reason,
      description: description || '',
    });

    res.status(201).json({ report });
  } catch (err) {
    console.error('CreateReport error:', err);
    res.status(500).json({ message: 'Server error.' });
  }
};
