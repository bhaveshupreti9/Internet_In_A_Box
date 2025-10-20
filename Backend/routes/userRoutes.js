import express from 'express';
import User from '../models/User.js';
import jwt from 'jsonwebtoken';

const router = express.Router();

// Generate JWT
const generateToken = (id) => {
  return jwt.sign({ id }, process.env.JWT_SECRET || 'secret', {
    expiresIn: '30d',
  });
};

// Middleware to protect routes
const protect = async (req, res, next) => {
  let token;

  if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
    try {
      token = req.headers.authorization.split(' ')[1];
      const decoded = jwt.verify(token, process.env.JWT_SECRET || 'secret');
      req.user = await User.findById(decoded.id).select('-password');
      next();
    } catch (error) {
      res.status(401).json({ error: 'Not authorized' });
    }
  }

  if (!token) {
    res.status(401).json({ error: 'Not authorized, no token' });
  }
};

// Register
router.post('/register', async (req, res) => {
  try {
    const { name, email, password } = req.body;
    
    const userExists = await User.findOne({ email });
    if (userExists) {
      return res.status(400).json({ error: 'User already exists' });
    }

    const user = await User.create({ name, email, password });
    
    res.status(201).json({
      user: {
        _id: user._id,
        name: user.name,
        email: user.email,
        savedArticles: user.savedArticles,
      },
      token: generateToken(user._id),
    });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

// Login
router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body;
    
    const user = await User.findOne({ email }).select('+password');
    
    if (user && (await user.matchPassword(password))) {
      res.json({
        user: {
          _id: user._id,
          name: user.name,
          email: user.email,
          savedArticles: user.savedArticles,
        },
        token: generateToken(user._id),
      });
    } else {
      res.status(401).json({ error: 'Invalid email or password' });
    }
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

// Save article
router.put('/save-article/:articleId', protect, async (req, res) => {
  try {
    const user = await User.findById(req.user._id);
    
    if (!user.savedArticles.includes(req.params.articleId)) {
      user.savedArticles.push(req.params.articleId);
      await user.save();
    }
    
    res.json({
      message: 'Article saved',
      data: user,
    });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

// Remove saved article
router.delete('/remove-article/:articleId', protect, async (req, res) => {
  try {
    const user = await User.findById(req.user._id);
    
    user.savedArticles = user.savedArticles.filter(
      id => id.toString() !== req.params.articleId
    );
    await user.save();
    
    res.json({
      message: 'Article removed',
      data: user,
    });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

export default router;