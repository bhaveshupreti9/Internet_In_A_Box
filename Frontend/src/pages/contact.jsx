import React, { useState } from 'react';
import api from '../services/api'; // We use the general api service here
import { FiSend } from 'react-icons/fi';

const ContactPage = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);
  const [feedback, setFeedback] = useState({ type: '', text: '' });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setFeedback({ type: '', text: '' });
    try {
      const response = await api.post('/contact', { name, email, message });
      setFeedback({ type: 'success', text: response.data.message });
      setName('');
      setEmail('');
      setMessage('');
    } catch (error) {
      const errorMsg = error.response?.data?.error || 'Failed to send message. Please try again.';
      setFeedback({ type: 'error', text: errorMsg });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex items-center justify-center min-h-[70vh] px-4">
      <div className="w-full max-w-xl p-8 space-y-6 bg-primary rounded-xl shadow-md">
        <div className="text-center">
          <FiSend className="mx-auto h-12 w-12 text-accent" />
          <h2 className="mt-6 text-3xl font-bold text-text-main">Contact Us</h2>
          <p className="mt-2 text-sm text-text-light">Have a question or feedback? We'd love to hear from you.</p>
        </div>
        <form className="space-y-6" onSubmit={handleSubmit}>
          <div>
            <label htmlFor="name" className="block text-sm font-medium text-text-main">Full Name</label>
            <input id="name" type="text" required value={name} onChange={(e) => setName(e.target.value)} className="mt-1 w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-accent focus:border-accent" />
          </div>
          <div>
            <label htmlFor="email" className="block text-sm font-medium text-text-main">Email Address</label>
            <input id="email" type="email" required value={email} onChange={(e) => setEmail(e.target.value)} className="mt-1 w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-accent focus:border-accent" />
          </div>
          <div>
            <label htmlFor="message" className="block text-sm font-medium text-text-main">Message</label>
            <textarea id="message" rows="4" required value={message} onChange={(e) => setMessage(e.target.value)} className="mt-1 w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-accent focus:border-accent"></textarea>
          </div>
          {feedback.text && (
            <p className={`text-sm text-center ${feedback.type === 'success' ? 'text-green-600' : 'text-red-600'}`}>
              {feedback.text}
            </p>
          )}
          <div>
            <button type="submit" disabled={loading} className="w-full flex justify-center py-3 px-4 border border-transparent rounded-full shadow-sm text-lg font-medium text-white bg-accent hover:bg-accent-hover focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-accent disabled:bg-gray-400">
              {loading ? 'Sending...' : 'Send Message'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default ContactPage;