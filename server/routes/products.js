const express = require('express');
const { body, validationResult } = require('express-validator');
const Product = require('../models/Product');
const Venue = require('../models/Venue');
const User = require('../models/User');
const auth = require('../middleware/auth');

const router = express.Router();

// Search products by name and location
router.get('/search', async (req, res) => {
  try {
    const { q, lat, lng, radius = 5000, category, sortBy = 'price' } = req.query;
    
    if (!q) {
      return res.status(400).json({ message: 'Search query is required' });
    }

    const escapedQ = q.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

    // First find venues within radius if location is provided
    let venueIds = [];
    if (lat && lng) {
      const nearbyVenues = await Venue.find({
        location: {
          $near: {
            $geometry: {
              type: 'Point',
              coordinates: [parseFloat(lng), parseFloat(lat)]
            },
            $maxDistance: parseInt(radius)
          }
        },
        isActive: true
      }).select('_id');
      
      venueIds = nearbyVenues.map(v => v._id);
    }

    // Build product search query
    let productQuery = {
      name: { $regex: new RegExp(escapedQ, 'i') },
      isActive: true
    };

    if (venueIds.length > 0) {
      productQuery.venue = { $in: venueIds };
    }

    if (category) {
      productQuery.category = category;
    }

    // Sort options
    let sortOptions = {};
    if (sortBy === 'price') {
      sortOptions = { 'price.amount': 1 };
    } else if (sortBy === 'newest') {
      sortOptions = { createdAt: -1 };
    }

    const products = await Product.find(productQuery)
      .populate({
        path: 'venue',
        populate: { path: 'addedBy', select: 'username level' }
      })
      .populate('reportedBy', 'username level')
      .sort(sortOptions)
      .limit(50);

    res.json(products);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Add new product to venue
router.post('/', auth, [
  body('name').notEmpty().trim().escape(),
  body('venueId').isMongoId(),
  body('price').isFloat({ min: 0 }),
  body('category').isIn(['Beverage', 'Food', 'Appetizer', 'Main Course', 'Dessert', 'Alcohol', 'Other'])
], async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const { name, venueId, price, category, description, photoUrl } = req.body;

    // Check if venue exists
    const venue = await Venue.findById(venueId);
    if (!venue) {
      return res.status(404).json({ message: 'Venue not found' });
    }

    // Check if product already exists at this venue
    const existingProduct = await Product.findOne({
      name: { $regex: new RegExp(name, 'i') },
      venue: venueId
    });

    if (existingProduct) {
      // Add to price history and update average
      existingProduct.priceHistory.push({
        price,
        reportedBy: req.userId
      });
      existingProduct.updateAveragePrice();
      await existingProduct.save();

      // Award points for price update
      await User.findByIdAndUpdate(req.userId, {
        $inc: { 
          points: 20,
          'contributions.updates': 1
        }
      });

      const updatedProduct = await Product.findById(existingProduct._id)
        .populate('venue')
        .populate('reportedBy', 'username level');

      return res.json(updatedProduct);
    }

    // Create new product
    const product = new Product({
      name,
      venue: venueId,
      price: {
        amount: price,
        currency: 'EUR'
      },
      category,
      description,
      photo: photoUrl ? { url: photoUrl, uploadedBy: req.userId } : undefined,
      reportedBy: req.userId
    });

    product.updateAveragePrice();
    await product.save();

    // Award points for adding new product
    await User.findByIdAndUpdate(req.userId, {
      $inc: { 
        points: 50,
        'contributions.updates': 1
      }
    });

    const populatedProduct = await Product.findById(product._id)
      .populate('venue')
      .populate('reportedBy', 'username level');

    res.status(201).json(populatedProduct);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Get products by venue
router.get('/venue/:venueId', async (req, res) => {
  try {
    const products = await Product.find({ 
      venue: req.params.venueId,
      isActive: true 
    })
    .populate('reportedBy', 'username level')
    .sort({ 'price.amount': 1 });

    res.json(products);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Verify product price
router.post('/:id/verify', auth, [
  body('price').isFloat({ min: 0 })
], async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const { price } = req.body;
    const product = await Product.findById(req.params.id);
    
    if (!product) {
      return res.status(404).json({ message: 'Product not found' });
    }

    // Check if user already verified this product
    const alreadyVerified = product.verifications.some(
      v => v.user.toString() === req.userId
    );

    if (alreadyVerified) {
      return res.status(400).json({ message: 'You have already verified this product' });
    }

    product.verifications.push({
      user: req.userId,
      price
    });

    product.updateAveragePrice();
    await product.save();

    // Award points for verification
    await User.findByIdAndUpdate(req.userId, {
      $inc: { points: 10 }
    });

    res.json(product);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;
