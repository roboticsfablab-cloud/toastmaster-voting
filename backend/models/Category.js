const mongoose = require('mongoose');

const nominationSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true
  },
  votes: {
    type: Number,
    default: 0
  }
});

const categorySchema = new mongoose.Schema({
  name: {
    type: String,
    required: true
  },
  selectionType: {
    type: String,
    enum: ['single', 'multiple'],
    default: 'single'
  },
  nominations: [nominationSchema],
  createdAt: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model('Category', categorySchema);
