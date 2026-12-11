// backend/routes/product.js
const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const upload = require('../middleware/upload');
const {
  getAllProducts,
  getProductById,
  createProduct,
  updateProduct,
  deleteProduct,
  updateStatus,
  getMyListings,
} = require('../controllers/productController');

// My listings must come BEFORE /:id to avoid "my-listings" being treated as an ID
router.get('/user/my-listings', auth, getMyListings);

router.get('/', getAllProducts);
router.get('/:id', getProductById);
router.post('/', auth, upload.array('images', 5), createProduct);
router.put('/:id', auth, upload.array('images', 5), updateProduct);
router.delete('/:id', auth, deleteProduct);
router.patch('/:id/status', auth, updateStatus);

module.exports = router;
