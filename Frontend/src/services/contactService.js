import api from './api';

export const contactService = {
  // Submit contact form
  submitContact: (contactData) => {
    // FIX: Changed from '/contacts' to '/contact' to match the backend route
    return api.post('/contact', contactData);
  },

  // Get all contacts (admin only)
  getContacts: (page = 1, limit = 10) => {
    // FIX: Changed from '/contacts' to '/contact'
    return api.get('/contact', { params: { page, limit } });
  },

  // Get single contact by ID (admin only)
  getContact: (id) => {
    // FIX: Changed from '/contacts' to '/contact'
    return api.get(`/contact/${id}`);
  },

  // Update contact status (admin only)
  updateContactStatus: (id, status) => {
    // FIX: Changed from '/contacts' to '/contact'
    return api.put(`/contact/${id}`, { status });
  },

  // Delete contact (admin only)
  deleteContact: (id) => {
    // FIX: Changed from '/contacts' to '/contact'
    return api.delete(`/contact/${id}`);
  }
};