import React, { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { FiSearch, FiX, FiTag } from 'react-icons/fi';
import api from '../services/api';
import { useAuth } from '../context/authContext';
import ArticleCard from '../components/ArticleCard';
import Loader from '../components/Loader';
import toast from 'react-hot-toast';

const ExplorePage = () => {
  const [articles, setArticles] = useState([]);
  const [loading, setLoading] = useState(true);
  const location = useLocation();
  const navigate = useNavigate();
  
  const queryParams = new URLSearchParams(location.search);
  const initialSearch = queryParams.get('search') || '';
  const initialTag = queryParams.get('tag') || '';
  
  const [searchTerm, setSearchTerm] = useState(initialSearch);
  const [activeTag, setActiveTag] = useState(initialTag);

  const { user, toggleSaveArticle, isAuthenticated } = useAuth();

  useEffect(() => {
    const fetchArticles = async () => {
      setLoading(true);
      try {
        let url = '/articles?';
        
        if (initialSearch) {
          url += `search=${initialSearch}`;
        }
        
        if (initialTag) {
          url += `${initialSearch ? '&' : ''}tag=${initialTag}`;
        }
        
        const response = await api.get(url);
        setArticles(response.data.data || []);
      } catch (error) {
        console.error("Failed to fetch articles:", error);
        setArticles([]);
        toast.error('Failed to fetch articles');
      } finally {
        setLoading(false);
      }
    };
    
    fetchArticles();
    setSearchTerm(initialSearch);
    setActiveTag(initialTag);
  }, [location.search]);

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchTerm.trim()) {
      navigate(`/explore?search=${encodeURIComponent(searchTerm.trim())}`);
    } else {
      navigate('/explore');
    }
  };

  const handleClearTag = () => {
    setActiveTag('');
    if (searchTerm) {
      navigate(`/explore?search=${encodeURIComponent(searchTerm)}`);
    } else {
      navigate('/explore');
    }
  };
  
  const handleToggleSave = async (articleId) => {
    if (!isAuthenticated) {
      toast.error('Please login to save articles');
      navigate('/login');
      return;
    }
    await toggleSaveArticle(articleId);
  };

  const isArticleSaved = (articleId) => user?.savedArticles?.includes(articleId);

  return (
    <div className="min-h-screen py-20">
      <div className="max-w-7xl mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <h1 className="text-5xl md:text-6xl font-bold mb-6">
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-600">
              Explore Knowledge
            </span>
          </h1>
          <p className="text-xl text-text-light">
            {activeTag ? `Articles tagged with "${activeTag}"` : 'Search through our vast collection of articles'}
          </p>
        </motion.div>

        {/* Active Tag Display */}
        <AnimatePresence>
          {activeTag && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="max-w-3xl mx-auto mb-6 flex items-center justify-center gap-3"
            >
              <div className="glass-card px-4 py-2 rounded-full flex items-center gap-3">
                <FiTag className="text-cyan-400" />
                <span className="text-white font-medium">
                  Filtering by: <span className="text-cyan-400">{activeTag}</span>
                </span>
                <motion.button
                  whileHover={{ scale: 1.1, rotate: 90 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={handleClearTag}
                  className="p-1 rounded-full hover:bg-red-500/20 text-red-400 transition-colors"
                >
                  <FiX className="w-4 h-4" />
                </motion.button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Search Bar */}
        <motion.form
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          onSubmit={handleSearch}
          className="max-w-3xl mx-auto mb-12"
        >
          <div className="glass-card p-2">
            <div className="flex items-center">
              <FiSearch className="ml-6 text-2xl text-cyan-400" />
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Search articles..."
                className="flex-1 px-6 py-4 bg-transparent text-white placeholder-gray-400 focus:outline-none text-lg"
              />
              {searchTerm && (
                <motion.button
                  type="button"
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={() => {
                    setSearchTerm('');
                    if (!activeTag) {
                      navigate('/explore');
                    }
                  }}
                  className="mr-2 p-2 rounded-full hover:bg-white/10 text-gray-400 hover:text-white transition-colors"
                >
                  <FiX className="w-5 h-5" />
                </motion.button>
              )}
              <button type="submit" className="holo-button mr-2">
                Search
              </button>
            </div>
          </div>
        </motion.form>

        {/* Results Count */}
        {!loading && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center mb-8"
          >
            <p className="text-text-light">
              Found <span className="text-cyan-400 font-bold">{articles.length}</span> article{articles.length !== 1 ? 's' : ''}
              {(searchTerm || activeTag) && (
                <span>
                  {' '}matching your {activeTag ? 'tag' : 'search'}
                </span>
              )}
            </p>
          </motion.div>
        )}

        {/* Articles Grid */}
        {loading ? (
          <Loader />
        ) : (
          <AnimatePresence mode="wait">
            {articles.length > 0 ? (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
              >
                {articles.map((article, index) => (
                  <motion.div
                    key={article._id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.05 }}
                  >
                    <ArticleCard
                      article={article}
                      onSave={handleToggleSave}
                      isSaved={isArticleSaved(article._id)}
                    />
                  </motion.div>
                ))}
              </motion.div>
            ) : (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="text-center py-20"
              >
                <div className="glass-card p-12 max-w-md mx-auto">
                  <div className="text-6xl mb-4">🔍</div>
                  <h3 className="text-2xl font-bold text-white mb-2">No Results Found</h3>
                  <p className="text-text-light mb-6">
                    {activeTag 
                      ? `No articles found with tag "${activeTag}"`
                      : searchTerm 
                        ? `No results found for "${searchTerm}"`
                        : "No articles available"}
                  </p>
                  {(searchTerm || activeTag) && (
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={() => {
                        setSearchTerm('');
                        setActiveTag('');
                        navigate('/explore');
                      }}
                      className="holo-button"
                    >
                      Clear Filters
                    </motion.button>
                  )}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        )}
      </div>
    </div>
  );
};

export default ExplorePage;