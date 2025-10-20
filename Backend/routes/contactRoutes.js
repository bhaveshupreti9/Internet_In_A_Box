import express from 'express';
const router = express.Router();

// Import controller functions by their specific names
import {
  createContact,
  getAllContacts,
  getContact,
  updateContactStatus
} from '../controllers/contactController.js'; // MUST include .js

// Import middleware
import { authenticateToken } from '../middleware/auth.js';

// Public route for anyone to submit the form
router.route('/').post(createContact);

// Protected routes for an admin to view and manage submissions
router.route('/').get(authenticateToken, getAllContacts);
router.route('/:id').get(authenticateToken, getContact);
router.route('/:id').put(authenticateToken, updateContactStatus);

// Export the router as the default for server.js to use
export default router;