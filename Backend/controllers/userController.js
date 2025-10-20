import User from '../models/User.js';
import jwt from 'jsonwebtoken';
import sendEmail from '../utils/sendEmail.js';

// Helper function to generate a JWT for authentication
const generateToken = (id) => {
  return jwt.sign({ id }, process.env.JWT_SECRET, { expiresIn: '30d' });
};

// @desc    Register a new user, validate, and send a welcome email
// @route   POST /api/users/register
const registerUser = async (req, res) => {
  const { name, email, password } = req.body;
  
  // 1. Validate input from the user
  if (!name || !email || !password) {
      return res.status(400).json({ success: false, error: 'Please provide name, email, and password.' });
  }
  if (password.length < 8) {
      return res.status(400).json({ success: false, error: 'Password must be at least 8 characters long.' });
  }

  try {
    // 2. Check if the user already exists
    const userExists = await User.findOne({ email });
    if (userExists) {
      return res.status(400).json({ success: false, error: 'A user with this email already exists.' });
    }
    
    // 3. Attempt to send the welcome email BEFORE creating the user
    console.log(`[1/3] Attempting to send welcome email to ${email}...`);
    const welcomeMessage = `<h1>Congratulations, ${name}!</h1><p>Welcome to Internet-in-a-Box, your offline knowledge platform.</p>`;
    await sendEmail({
      email: email,
      subject: 'Welcome to Internet-in-a-Box!',
      message: welcomeMessage
    });
    console.log(`[2/3] Email sent successfully.`);

    // 4. If the email was sent, create the user in the database
    const user = await User.create({ name, email, password });
    console.log(`[3/3] User ${email} created successfully in the database.`);

    // 5. Send back a success response with token and user data
    res.status(201).json({
      success: true,
      token: generateToken(user._id),
      user: { _id: user._id, name: user.name, email: user.email, savedArticles: user.savedArticles },
    });

  } catch (error) {
    console.error('!!! REGISTRATION FAILED !!!');
    console.error('The real error is:', error);
    
    if (error.message.includes('Email')) {
        return res.status(500).json({ success: false, error: 'Could not send welcome email. Please check server configuration and logs.' });
    }
    return res.status(500).json({ success: false, error: 'Server error during registration. Please try again.' });
  }
};

// @desc    Authenticate user & get token (Login)
// @route   POST /api/users/login
const loginUser = async (req, res) => {
  const { email, password } = req.body;
  if (!email || !password) {
      return res.status(400).json({ success: false, error: 'Please provide both email and password.' });
  }
  try {
    // Find the user and explicitly include the password for comparison
    const user = await User.findOne({ email }).select('+password');
    
    // Check if user exists AND if the password matches
    if (!user || !(await user.matchPassword(password))) {
      return res.status(401).json({ success: false, error: 'Invalid email or password.' });
    }

    // If successful, send back token and user data
    res.json({
      success: true,
      token: generateToken(user._id),
      user: { _id: user._id, name: user.name, email: user.email, savedArticles: user.savedArticles },
    });
  } catch (error) {
    console.error('Login Error:', error);
    res.status(500).json({ success: false, error: 'Server error during login.' });
  }
};

// @desc    Get user profile
// @route   GET /api/users/profile
const getUserProfile = async (req, res) => {
  // The `req.user` object is attached by the `authenticateToken` middleware
  res.status(200).json({ success: true, data: req.user });
};

// @desc    Save an article to a user's list (Bookmark)
// @route   PUT /api/users/save-article/:id
const saveArticle = async (req, res) => {
  try {
    const user = await User.findById(req.user._id);
    const articleId = req.params.id;

    if (!user.savedArticles.includes(articleId)) {
      user.savedArticles.push(articleId);
      await user.save();
      const updatedUser = await User.findById(req.user._id).select('-password');
      res.status(200).json({ success: true, message: 'Article saved!', data: updatedUser });
    } else {
      res.status(400).json({ success: false, error: 'Article is already saved.' });
    }
  } catch (error) {
    res.status(500).json({ success: false, error: 'Server Error' });
  }
};

// @desc    Remove a saved article from a user's list (Un-bookmark)
// @route   DELETE /api/users/remove-article/:id
const removeArticle = async (req, res) => {
  try {
    const user = await User.findById(req.user._id);
    const articleId = req.params.id;

    user.savedArticles = user.savedArticles.filter(
      (savedId) => savedId.toString() !== articleId
    );

    await user.save();
    const updatedUser = await User.findById(req.user._id).select('-password');
    res.status(200).json({ success: true, message: 'Article removed!', data: updatedUser });
  } catch (error) {
    res.status(500).json({ success: false, error: 'Server Error' });
  }
};

// @desc    Get all of a user's saved articles
// @route   GET /api/users/saved-articles
const getSavedArticles = async (req, res) => {
    try {
        const user = await User.findById(req.user._id).populate('savedArticles');
        if (!user) {
            return res.status(404).json({ success: false, error: 'User not found' });
        }
        res.status(200).json({ success: true, data: user.savedArticles });
    } catch (error) {
        res.status(500).json({ success: false, error: 'Server Error' });
    }
};

// Export all functions so they can be used in the router
export {
  registerUser,
  loginUser,
  getUserProfile,
  saveArticle,
  removeArticle,
  getSavedArticles,
};