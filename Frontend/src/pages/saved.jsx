import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { FiBookmark, FiAlertCircle } from 'react-icons/fi';
import api from '../services/api';
import { useAuth } from '../context/authContext';
import ArticleCard from '../components/ArticleCard';
import Loader from '../components/Loader';
import toast from 'react-hot-toast';

const SavedPage = () => {
  const [savedArticles, setSavedArticles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const { user, toggleSaveArticle } = useAuth();

  useEffect(() => {
    fetchSavedArticles();
  }, [user]);

  const fetchSavedArticles = async () => {
    if (!user?.savedArticles || user.savedArticles.length === 0) {
      setSavedArticles([]);
      setLoading(false);
      return;
    }

    setLoading(true);
    setError(null);
    
    try {
      // Fetch all articles and filter by saved IDs
      const response = await api.get('/articles');
      const allArticles = response.data.data || [];
      
      // Filter articles that are in user's savedArticles array
      const saved = allArticles.filter(article => 
        user.savedArticles.includes(article._id)
      );
      
      setSavedArticles(saved);
    } catch (error) {
      console.error('Failed to fetch saved articles:', error);
      setError('Failed to load saved articles. Please try again.');
      toast.error('Failed to load saved articles');
    } finally {
      setLoading(false);
    }
  };

  const handleUnsave = async (articleId) => {
    await toggleSaveArticle(articleId);
    // Remove from local state immediately for better UX
    setSavedArticles(prev => prev.filter(article => article._id !== articleId));
    toast.success('Article removed from saved');
  };

  return (
    <div className="min-h-screen py-20">
      <div className="max-w-7xl mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-gradient-to-br from-cyan-400 to-purple-600 mb-6">
            <FiBookmark className="w-10 h-10 text-white" />
          </div>
          <h1 className="text-5xl md:text-6xl font-bold mb-4">
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-600">
              Saved Articles
            </span>
          </h1>
          <p className="text-xl text-text-light">Your personal knowledge collection</p>
        </motion.div>

        {loading ? (
          <Loader />
        ) : error ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-20"
          >
            <div className="glass-card p-12 max-w-md mx-auto">
              <FiAlertCircle className="w-16 h-16 text-red-400 mx-auto mb-4" />
              <h3 className="text-2xl font-bold text-white mb-2">Oops!</h3>
              <p className="text-text-light mb-6">{error}</p>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={fetchSavedArticles}
                className="holo-button"
              >
                Try Again
              </motion.button>
            </div>
          </motion.div>
        ) : savedArticles.length > 0 ? (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center mb-8"
            >
              <p className="text-text-light">
                You have <span className="text-cyan-400 font-bold">{savedArticles.length}</span> saved article{savedArticles.length !== 1 ? 's' : ''}
              </p>
            </motion.div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {savedArticles.map((article, index) => (
                <motion.div
                  key={article._id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.05 }}
                >
                  <ArticleCard
                    article={article}
                    onSave={handleUnsave}
                    isSaved={true}
                  />
                </motion.div>
              ))}
            </div>
          </>
        ) : (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-20"
          >
            <div className="glass-card p-12 max-w-md mx-auto">
              <div className="text-6xl mb-4">📚</div>
              <h3 className="text-2xl font-bold text-white mb-2">No Saved Articles Yet</h3>
              <p className="text-text-light mb-6">
                Start exploring and save articles for offline access
              </p>
              <motion.a
                href="/explore"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="inline-block holo-button"
              >
                Explore Articles
              </motion.a>
            </div>
          </motion.div>
        )}
      </div>
    </div>
  );
};

export default SavedPage;