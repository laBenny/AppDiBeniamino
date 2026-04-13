const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
  username: {
    type: String,
    required: true,
    unique: true,
    trim: true,
    minlength: 3,
    maxlength: 20
  },
  email: {
    type: String,
    required: true,
    unique: true,
    lowercase: true,
    trim: true
  },
  password: {
    type: String,
    required: true,
    minlength: 6
  },
  points: {
    type: Number,
    default: 0
  },
  level: {
    type: String,
    enum: ['Bronze', 'Silver', 'Gold', 'Platinum'],
    default: 'Bronze'
  },
  avatar: {
    type: String,
    default: ''
  },
  contributions: {
    venues: { type: Number, default: 0 },
    updates: { type: Number, default: 0 },
    photos: { type: Number, default: 0 }
  },
  badges: [{
    name: String,
    earnedAt: { type: Date, default: Date.now }
  }],
  isActive: {
    type: Boolean,
    default: true
  }
}, {
  timestamps: true
});

// Calculate user level based on points
userSchema.methods.updateLevel = function() {
  if (this.points >= 10000) this.level = 'Platinum';
  else if (this.points >= 5000) this.level = 'Gold';
  else if (this.points >= 1000) this.level = 'Silver';
  else this.level = 'Bronze';
};

module.exports = mongoose.model('User', userSchema);
