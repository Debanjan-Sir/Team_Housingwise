// backend/controllers/productController.js
const Product = require('../models/Product');
const uploadToCloudinary = require('../utils/uploadToCloudinary');

// GET /api/products
exports.getAllProducts = async (req, res) => {
  try {
    const {
      category,
      condition,
      status,
      search,
      minPrice,
      maxPrice,
      sort,
      page = 1,
      limit = 12,
    } = req.query;

    const filter = {};

    // Default: only show available products
    filter.status = status || 'AVAILABLE';

    if (category) filter.category = category;
    if (condition) filter.condition = condition;

    if (search) {
      filter.$or = [
        { title: { $regex: search, $options: 'i' } },
        { description: { $regex: search, $options: 'i' } },
      ];
    }

    if (minPrice || maxPrice) {
      filter.sellingPrice = {};
      if (minPrice) filter.sellingPrice.$gte = Number(minPrice);
      if (maxPrice) filter.sellingPrice.$lte = Number(maxPrice);
    }

    // Sort options
    let sortOption = { createdAt: -1 }; // newest first default
    if (sort === 'price_asc') sortOption = { sellingPrice: 1 };
    if (sort === 'price_desc') sortOption = { sellingPrice: -1 };
    if (sort === 'oldest') sortOption = { createdAt: 1 };

    const skip = (Number(page) - 1) * Number(limit);

    const [products, total] = await Promise.all([
      Product.find(filter)
        .populate('seller', 'name email branch year')
        .sort(sortOption)
        .skip(skip)
        .limit(Number(limit)),
      Product.countDocuments(filter),
    ]);

    res.json({
      products,
      total,
      page: Number(page),
      totalPages: Math.ceil(total / Number(limit)),
    });
  } catch (err) {
    console.error('GetAllProducts error:', err);
    res.status(500).json({ message: 'Server error fetching products.' });
  }
};

// GET /api/products/:id
exports.getProductById = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id).populate(
      'seller',
      'name email branch year hostel phone'
    );
    if (!product) {
      return res.status(404).json({ message: 'Product not found.' });
    }
    res.json({ product });
  } catch (err) {
    console.error('GetProductById error:', err);
    res.status(500).json({ message: 'Server error.' });
  }
};

// POST /api/products
exports.createProduct = async (req, res) => {
  try {
    const { title, description, category, sellingPrice, originalPrice, condition, location } = req.body;

    if (!title || !description || !category || !sellingPrice || !condition) {
      return res.status(400).json({ message: 'Title, description, category, sellingPrice, and condition are required.' });
    }

    // Upload images to Cloudinary
    let imageUrls = [];
    if (req.files && req.files.length > 0) {
      const uploads = req.files.map((file) => uploadToCloudinary(file.buffer));
      imageUrls = await Promise.all(uploads);
    }

    const product = await Product.create({
      title,
      description,
      category,
      sellingPrice: Number(sellingPrice),
      originalPrice: originalPrice ? Number(originalPrice) : undefined,
      condition,
      images: imageUrls,
      seller: req.userId,
      location: location || '',
    });

    const populated = await product.populate('seller', 'name email branch year');
    res.status(201).json({ product: populated });
  } catch (err) {
    console.error('CreateProduct error:', err);
    res.status(500).json({ message: 'Server error creating product.' });
  }
};

// PUT /api/products/:id
exports.updateProduct = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);
    if (!product) return res.status(404).json({ message: 'Product not found.' });

    if (product.seller.toString() !== req.userId) {
      return res.status(403).json({ message: 'You can only edit your own listings.' });
    }

    const { title, description, category, sellingPrice, originalPrice, condition, location } = req.body;

    if (title) product.title = title;
    if (description) product.description = description;
    if (category) product.category = category;
    if (sellingPrice) product.sellingPrice = Number(sellingPrice);
    if (originalPrice !== undefined) product.originalPrice = Number(originalPrice);
    if (condition) product.condition = condition;
    if (location !== undefined) product.location = location;

    // Upload new images if provided
    if (req.files && req.files.length > 0) {
      const uploads = req.files.map((file) => uploadToCloudinary(file.buffer));
      const newUrls = await Promise.all(uploads);
      product.images = newUrls;
    }

    await product.save();
    const populated = await product.populate('seller', 'name email branch year');
    res.json({ product: populated });
  } catch (err) {
    console.error('UpdateProduct error:', err);
    res.status(500).json({ message: 'Server error updating product.' });
  }
};

// DELETE /api/products/:id
exports.deleteProduct = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);
    if (!product) return res.status(404).json({ message: 'Product not found.' });

    // Allow seller or admin
    if (product.seller.toString() !== req.userId && req.userRole !== 'admin') {
      return res.status(403).json({ message: 'Not authorized to delete this listing.' });
    }

    await Product.findByIdAndDelete(req.params.id);
    res.json({ message: 'Product deleted successfully.' });
  } catch (err) {
    console.error('DeleteProduct error:', err);
    res.status(500).json({ message: 'Server error deleting product.' });
  }
};

// PATCH /api/products/:id/status
exports.updateStatus = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);
    if (!product) return res.status(404).json({ message: 'Product not found.' });

    if (product.seller.toString() !== req.userId) {
      return res.status(403).json({ message: 'Only the seller can update status.' });
    }

    const { status } = req.body;
    if (!['AVAILABLE', 'RESERVED', 'SOLD'].includes(status)) {
      return res.status(400).json({ message: 'Invalid status. Must be AVAILABLE, RESERVED, or SOLD.' });
    }

    product.status = status;
    await product.save();

    res.json({ product });
  } catch (err) {
    console.error('UpdateStatus error:', err);
    res.status(500).json({ message: 'Server error updating status.' });
  }
};

// GET /api/products/user/my-listings
exports.getMyListings = async (req, res) => {
  try {
    const products = await Product.find({ seller: req.userId })
      .sort({ createdAt: -1 })
      .populate('seller', 'name email');
    res.json({ products });
  } catch (err) {
    console.error('GetMyListings error:', err);
    res.status(500).json({ message: 'Server error.' });
  }
};
