const mongoose = require('mongoose');

const productSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    trim: true
  },
  category: {
    type: String,
    enum: ['Beverage', 'Food', 'Appetizer', 'Main Course', 'Dessert', 'Alcohol', 'Other'],
    required: true
  },
  venue: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Venue',
    required: true
  },
  price: {
    amount: { type: Number, required: true },
    currency: { type: String, default: 'EUR' }
  },
  description: {
    type: String,
    maxlength: 200
  },
  photo: {
    url: String,
    uploadedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' }
  },
  reportedBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  verifications: [{
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
    price: { type: Number },
    verifiedAt: { type: Date, default: Date.now }
  }],
  averagePrice: {
    type: Number
  },
  priceHistory: [{
    price: Number,
    reportedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
    reportedAt: { type: Date, default: Date.now }
  }],
  isActive: {
    type: Boolean,
    default: true
  }
}, {
  timestamps: true
});

// Calculate average price when new verifications are added
productSchema.methods.updateAveragePrice = function() {
  if (this.verifications.length > 0) {
    const total = this.verifications.reduce((sum, v) => sum + v.price, 0) + this.price.amount;
    this.averagePrice = total / (this.verifications.length + 1);
  } else {
    this.averagePrice = this.price.amount;
  }
};

module.exports = mongoose.model('Product', productSchema);
