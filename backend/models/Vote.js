const mongoose = require('mongoose');

const voteSchema = new mongoose.Schema({
  categoryId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Category',
    required: true
  },
  nominationIds: [{
    type: mongoose.Schema.Types.ObjectId,
    required: true
  }],
  voterIdentifier: {
    type: String,
    required: true
  },
  timestamp: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model('Vote', voteSchema);
