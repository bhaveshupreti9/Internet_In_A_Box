import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import api from '../services/api';
import ArticleCard from '../components/ArticleCard';
import Loader from '../components/Loader';
import { useAuth } from '../context/authContext';
import { FiArrowLeft } from 'react-icons/fi';

const CategoryPage = () => {
  const { categoryName } = useParams();
  const navigate = useNavigate();
  const [articles, setArticles] = useState([]);
  const [loading, setLoading] = useState(true);
  const { user, toggleSaveArticle, isAuthenticated } = useAuth();

  useEffect(() => {
    const fetchCategoryArticles = async () => {
      setLoading(true);
      try {
        const response = await api.get(`/articles?category=${categoryName}`);
        setArticles(response.data.data);
      } catch (error) {
        console.error("Failed to fetch articles:", error);
        setArticles([]);
      } finally {
        setLoading(false);
      }
    };
    fetchCategoryArticles();
  }, [categoryName]);

  const handleToggleSave = async (articleId) => {
    if (!isAuthenticated) {
      navigate('/login');
      return;
    }
    await toggleSaveArticle(articleId);
  };

  const isArticleSaved = (articleId) => user?.savedArticles?.includes(articleId);

  return (
    <div className="min-h-screen py-20">
      <div className="max-w-7xl mx-auto px-4">
        <motion.button
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          onClick={() => navigate('/explore')}
          className="flex items-center gap-2 mb-8 text-text-light hover:text-white transition-colors"
        >
          <FiArrowLeft />
          Back to Explore
        </motion.button>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-5xl font-bold mb-12 text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-600"
        >
          {categoryName}
        </motion.h1>

        {loading ? (
          <Loader />
        ) : articles.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {articles.map((article, index) => (
              <motion.div
                key={article._id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                <ArticleCard
                  article={article}
                  onSave={handleToggleSave}
                  isSaved={isArticleSaved(article._id)}
                />
              </motion.div>
            ))}
          </div>
        ) : (
          <p className="text-center text-text-light text-xl">
            No articles found in this category.
          </p>
        )}
      </div>
    </div>
  );
};

export default CategoryPage;