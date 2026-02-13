const mongoose = require('mongoose');

const carSchema = new mongoose.Schema({
  model: {
    type: String,
    required: true,
    trim: true
  },
  company: {
    type: String,
    required: true,
    trim: true
  },
  price: {
    type: Number,
    required: true,
    min: 0
  },
  fuel_type: {
    type: String,
    enum: ['Petrol', 'Diesel', 'Electric', 'Hybrid', 'CNG'],
    required: [true, 'Fuel type is required']
  },
  contact: {
    type: String,
    required: true,
    trim: true
  },
  email: {
    type: String,
    required: true,
    trim: true,
    lowercase: true
  },
  mileage: {
    type: Number,
    required: true,
    min: 0
  },
  km: {
    type: Number,
    required: true,
    min: 0
  },
  year: {
    type: Number,
    required: true,
    min: 1900,
    max: new Date().getFullYear()
  },
  location: {
    type: String,
    required: true,
    trim: true
  },
  description: {
    type: String,
    required: true,
    trim: true
  },
  images: {
    type: [String],
    required: true,
    validate: {
      validator: function(v) {
        return v.length > 0 && v.length <= 5;
      },
      message: 'You must provide between 1 and 5 images'
    }
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

// Add text index for search functionality
carSchema.index({
  model: 'text',
  company: 'text',
  location: 'text',
  description: 'text'
});

module.exports = mongoose.model('Car', carSchema);