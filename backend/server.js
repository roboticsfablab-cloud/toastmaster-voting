const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const bcrypt = require('bcryptjs');
require('dotenv').config();

const Category = require('./models/Category');
const Vote = require('./models/Vote');

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// MongoDB Connection
mongoose.connect(process.env.MONGODB_URI)
.then(() => console.log('MongoDB connected successfully'))
.catch(err => console.error('MongoDB connection error:', err));

// Admin Authentication
app.post('/api/admin/login', async (req, res) => {
  const { password } = req.body;

  if (password === process.env.ADMIN_PASSWORD) {
    res.json({ success: true, message: 'Login successful' });
  } else {
    res.status(401).json({ success: false, message: 'Invalid password' });
  }
});

// Category Routes
app.get('/api/categories', async (req, res) => {
  try {
    const categories = await Category.find().sort({ createdAt: -1 });
    res.json(categories);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.post('/api/categories', async (req, res) => {
  try {
    const { name, selectionType, nominations } = req.body;
    const category = new Category({
      name,
      selectionType,
      nominations: nominations.map(nom => ({ name: nom, votes: 0 }))
    });
    await category.save();
    res.status(201).json(category);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

app.put('/api/categories/:id', async (req, res) => {
  try {
    const { name, selectionType, nominations } = req.body;
    const category = await Category.findByIdAndUpdate(
      req.params.id,
      {
        name,
        selectionType,
        nominations: nominations.map(nom => ({
          name: nom.name || nom,
          votes: nom.votes || 0
        }))
      },
      { new: true }
    );
    res.json(category);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

app.delete('/api/categories/:id', async (req, res) => {
  try {
    await Category.findByIdAndDelete(req.params.id);
    await Vote.deleteMany({ categoryId: req.params.id });
    res.json({ message: 'Category deleted successfully' });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

// Voting Routes
app.post('/api/vote', async (req, res) => {
  try {
    const { categoryId, nominationIds, voterIdentifier } = req.body;

    // Check if user already voted in this category
    const existingVote = await Vote.findOne({ categoryId, voterIdentifier });
    if (existingVote) {
      return res.status(400).json({ error: 'You have already voted in this category' });
    }

    // Create vote record
    const vote = new Vote({
      categoryId,
      nominationIds,
      voterIdentifier
    });
    await vote.save();

    // Update vote counts
    const category = await Category.findById(categoryId);
    nominationIds.forEach(nomId => {
      const nomination = category.nominations.id(nomId);
      if (nomination) {
        nomination.votes += 1;
      }
    });
    await category.save();

    res.status(201).json({ message: 'Vote recorded successfully' });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

// Get voting results
app.get('/api/results', async (req, res) => {
  try {
    const categories = await Category.find();
    const results = categories.map(cat => {
      const totalVotes = cat.nominations.reduce((sum, nom) => sum + nom.votes, 0);
      return {
        categoryId: cat._id,
        categoryName: cat.name,
        selectionType: cat.selectionType,
        totalVotes,
        nominations: cat.nominations.map(nom => ({
          id: nom._id,
          name: nom.name,
          votes: nom.votes,
          percentage: totalVotes > 0 ? ((nom.votes / totalVotes) * 100).toFixed(2) : 0
        }))
      };
    });
    res.json(results);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Reset all votes (admin only)
app.post('/api/admin/reset-votes', async (req, res) => {
  try {
    await Vote.deleteMany({});
    const categories = await Category.find();
    for (let category of categories) {
      category.nominations.forEach(nom => {
        nom.votes = 0;
      });
      await category.save();
    }
    res.json({ message: 'All votes have been reset' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
