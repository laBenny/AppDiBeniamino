const express = require('express');
const { body, validationResult } = require('express-validator');
const Venue = require('../models/Venue');
const User = require('../models/User');
const auth = require('../middleware/auth');

const router = express.Router();

// Get nearby venues
router.get('/nearby', async (req, res) => {
  try {
    const { lat, lng, radius = 5000, category } = req.query;
    
    if (!lat || !lng) {
      return res.status(400).json({ message: 'Latitude and longitude are required' });
    }

    const query = {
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
    };

    if (category) {
      query.category = category;
    }

    const venues = await Venue.find(query)
      .populate('addedBy', 'username level')
      .limit(50);

    res.json(venues);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Add new venue
router.post('/', auth, [
  body('name').notEmpty().trim().escape(),
  body('address').notEmpty().trim(),
  body('lat').isFloat({ min: -90, max: 90 }),
  body('lng').isFloat({ min: -180, max: 180 }),
  body('category').isIn(['Restaurant', 'Bar', 'Cafe', 'Fast Food', 'Pub', 'Other'])
], async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const { name, address, lat, lng, category, description } = req.body;

    // Check if venue already exists at this location
    const existingVenue = await Venue.findOne({
      location: {
        $near: {
          $geometry: {
            type: 'Point',
            coordinates: [lng, lat]
          },
          $maxDistance: 50 // 50 meters
        }
      },
      name: { $regex: new RegExp(name, 'i') }
    });

    if (existingVenue) {
      return res.status(400).json({ message: 'Venue already exists at this location' });
    }

    const venue = new Venue({
      name,
      address,
      location: {
        type: 'Point',
        coordinates: [lng, lat]
      },
      category,
      description,
      addedBy: req.userId
    });

    await venue.save();

    // Award points for adding new venue
    await User.findByIdAndUpdate(req.userId, {
      $inc: { 
        points: 100,
        'contributions.venues': 1
      }
    });

    const populatedVenue = await Venue.findById(venue._id)
      .populate('addedBy', 'username level');

    res.status(201).json(populatedVenue);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Search venues by name (must be BEFORE /:id to avoid route conflict)
router.get('/search/:query', async (req, res) => {
  try {
    const { query } = req.params;
    const { lat, lng, radius = 10000 } = req.query;
    const escaped = query.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

    let searchQuery = {
      name: { $regex: new RegExp(escaped, 'i') },
      isActive: true
    };

    if (lat && lng) {
      searchQuery.location = {
        $near: {
          $geometry: {
            type: 'Point',
            coordinates: [parseFloat(lng), parseFloat(lat)]
          },
          $maxDistance: parseInt(radius)
        }
      };
    }

    const venues = await Venue.find(searchQuery)
      .populate('addedBy', 'username level')
      .limit(20);

    res.json(venues);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Get venue details
router.get('/:id', async (req, res) => {
  try {
    const venue = await Venue.findById(req.params.id)
      .populate('addedBy', 'username level');
    
    if (!venue) {
      return res.status(404).json({ message: 'Venue not found' });
    }

    res.json(venue);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;
