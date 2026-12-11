// backend/routes/admin.js
const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const admin = require('../middleware/admin');
const {
  getAllUsers,
  suspendUser,
  getAllListings,
  deleteListing,
  getReports,
  updateReportStatus,
  getDashboardStats,
} = require('../controllers/adminController');

// All admin routes require auth + admin middleware
router.use(auth, admin);

router.get('/users', getAllUsers);
router.patch('/users/:id/suspend', suspendUser);
router.get('/listings', getAllListings);
router.delete('/listings/:id', deleteListing);
router.get('/reports', getReports);
router.patch('/reports/:id', updateReportStatus);
router.get('/stats', getDashboardStats);

module.exports = router;

