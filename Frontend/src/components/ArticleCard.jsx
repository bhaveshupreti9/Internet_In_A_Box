import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FiBookmark, FiClock, FiTag } from 'react-icons/fi';
import Tilt from 'react-parallax-tilt';
import toast from 'react-hot-toast';
import ArticleModal from './ArticleModal';

const ArticleCard = ({ article, onSave, isSaved }) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const navigate = useNavigate();

  const handleSave = () => {
    onSave(article._id);
    toast.success(isSaved ? 'Removed from saved' : 'Article saved!', {
      icon: isSaved ? '❌' : '✅',
    });
  };

  const handleTagClick = (e, tag) => {
    e.stopPropagation();
    navigate(`/explore?tag=${encodeURIComponent(tag)}`);
  };

  // Truncate content
  const truncateText = (text, maxLength) => {
    if (!text) return '';
    if (text.length <= maxLength) return text;
    return text.substring(0, maxLength);
  };

  const previewLength = 150;
  const showReadMore = article.content && article.content.length > previewLength;

  return (
    <>
      <Tilt
        className="h-full"
        tiltMaxAngleX={10}
        tiltMaxAngleY={10}
        perspective={1000}
        glareEnable={true}
        glareMaxOpacity={0.2}
      >
        <motion.article
          layout
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          whileHover={{ y: -5 }}
          className="h-full glass-card group overflow-hidden flex flex-col"
        >
          <div className="p-6 flex flex-col flex-grow">
            {/* Header - Category & Bookmark */}
            <div className="flex items-center justify-between mb-4">
              <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-medium bg-gradient-to-r from-cyan-400/20 to-purple-600/20 text-white border border-cyan-400/30">
                <FiTag className="w-3 h-3" />
                {article.category || 'General'}
              </span>
              <motion.button
                whileHover={{ scale: 1.2, rotate: 15 }}
                whileTap={{ scale: 0.9 }}
                onClick={handleSave}
                className={`p-2 rounded-full transition-all ${
                  isSaved 
                    ? 'bg-gradient-to-r from-cyan-400 to-purple-600 shadow-lg' 
                    : 'glass-card hover:bg-white/10'
                }`}
              >
                <FiBookmark className={`w-4 h-4 ${isSaved ? 'fill-current text-white' : 'text-white'}`} />
              </motion.button>
            </div>

            {/* Title */}
            <h3 className="text-xl font-bold mb-3 text-white group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-cyan-400 group-hover:to-purple-600 transition-all line-clamp-2">
              {article.title}
            </h3>

            {/* Content Preview */}
            <div className="flex-grow mb-4">
              <p className="text-text-light text-sm leading-relaxed line-clamp-4">
                {truncateText(article.content, previewLength)}
                {showReadMore && '...'}
              </p>

              {/* Read More Button */}
              {showReadMore && (
                <motion.button
                  whileHover={{ scale: 1.05, x: 5 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setIsModalOpen(true)}
                  className="mt-3 inline-flex items-center gap-2 text-cyan-400 hover:text-cyan-300 font-semibold text-sm transition-colors group/btn"
                >
                  <span>Read full article</span>
                  <motion.span
                    animate={{ x: [0, 5, 0] }}
                    transition={{ repeat: Infinity, duration: 1.5 }}
                  >
                    →
                  </motion.span>
                </motion.button>
              )}
            </div>

            {/* Tags Section */}
            {article.tags && article.tags.length > 0 && (
              <div className="mb-4">
                <div className="flex flex-wrap gap-2">
                  {article.tags.slice(0, 3).map((tag, index) => (
                    <motion.button
                      key={index}
                      onClick={(e) => handleTagClick(e, tag)}
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={{ opacity: 1, scale: 1 }}
                      whileHover={{ scale: 1.1, y: -2 }}
                      whileTap={{ scale: 0.95 }}
                      transition={{ delay: index * 0.05 }}
                      className="px-3 py-1.5 rounded-full text-xs font-medium bg-gradient-to-r from-cyan-500/20 to-purple-500/20 text-cyan-300 border border-cyan-400/40 hover:border-cyan-400 hover:from-cyan-500/30 hover:to-purple-500/30 hover:shadow-lg hover:shadow-cyan-400/20 transition-all cursor-pointer"
                    >
                      {tag}
                    </motion.button>
                  ))}
                  {article.tags.length > 3 && (
                    <span className="inline-flex items-center px-3 py-1.5 rounded-full text-xs text-gray-400 bg-white/5">
                      +{article.tags.length - 3}
                    </span>
                  )}
                </div>
              </div>
            )}

            {/* Footer - Date */}
            <div className="flex items-center justify-between text-sm text-text-light border-t border-white/10 pt-4 mt-auto">
              <span className="flex items-center gap-1">
                <FiClock className="w-4 h-4" />
                {new Date(article.createdAt).toLocaleDateString('en-US', {
                  month: 'short',
                  day: 'numeric',
                  year: 'numeric'
                })}
              </span>
            </div>
          </div>

          {/* Hover Gradient Overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-cyan-400/5 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />
        </motion.article>
      </Tilt>

      {/* Article Modal */}
      <ArticleModal
        article={article}
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSave={onSave}
        isSaved={isSaved}
      />
    </>
  );
};

export default ArticleCard;