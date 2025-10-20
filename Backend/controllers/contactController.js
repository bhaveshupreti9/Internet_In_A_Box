import Contact from '../models/Contact.js';

// @desc    Create a new contact message
// @route   POST /api/contact
// @access  Public
const createContact = async (req, res) => {
  const { name, email, message } = req.body;

  if (!name || !email || !message) {
    return res.status(400).json({ success: false, error: 'Please provide all required fields' });
  }

  try {
    const newContact = await Contact.create({ name, email, message });
    res.status(201).json({
      success: true,
      message: 'Thank you for your message! We will get back to you shortly.',
      data: newContact,
    });
  } catch (error) {
    res.status(500).json({ success: false, error: 'Server Error: Could not submit message' });
  }
};

// @desc    Get all contact messages (Admin)
// @route   GET /api/contact
// @access  Private
const getAllContacts = async (req, res) => {
  try {
    const contacts = await Contact.find().sort({ createdAt: -1 });
    res.status(200).json({ success: true, count: contacts.length, data: contacts });
  } catch (error) {
    res.status(500).json({ success: false, error: 'Server Error' });
  }
};

// @desc    Get a single contact message by ID (Admin)
// @route   GET /api/contact/:id
// @access  Private
const getContact = async (req, res) => {
  try {
    const contact = await Contact.findById(req.params.id);
    if (!contact) {
      return res.status(404).json({ success: false, error: 'Contact message not found' });
    }
    res.status(200).json({ success: true, data: contact });
  } catch (error) {
    res.status(500).json({ success: false, error: 'Server Error' });
  }
};

// @desc    Update a contact message's status (Admin)
// @route   PUT /api/contact/:id
// @access  Private
const updateContactStatus = async (req, res) => {
  try {
    const contact = await Contact.findByIdAndUpdate(
      req.params.id,
      { status: req.body.status },
      { new: true, runValidators: true }
    );
    if (!contact) {
      return res.status(404).json({ success: false, error: 'Contact message not found' });
    }
    res.status(200).json({ success: true, data: contact });
  } catch (error) {
    res.status(500).json({ success: false, error: 'Server Error' });
  }
};

// --- THIS IS THE CRITICAL FIX ---
// We are exporting each function by its name.
export {
  createContact,
  getAllContacts,
  getContact,
  updateContactStatus,
};