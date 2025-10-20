import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiX, FiClock, FiTag, FiBookmark, FiExternalLink } from 'react-icons/fi';
import { useNavigate } from 'react-router-dom';

const ArticleModal = ({ article, isOpen, onClose, onSave, isSaved }) => {
  const navigate = useNavigate();

  // Prevent body scroll when modal is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  // Close on ESC key
  useEffect(() => {
    const handleEsc = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, [onClose]);

  const handleTagClick = (tag) => {
    onClose();
    navigate(`/explore?tag=${encodeURIComponent(tag)}`);
  };

  const handleBackdropClick = (e) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  return (
    <AnimatePresence>
      {isOpen && article && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={handleBackdropClick}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
        >
          <motion.div
            initial={{ scale: 0.9, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.9, opacity: 0, y: 20 }}
            transition={{ type: 'spring', damping: 25, stiffness: 300 }}
            className="relative w-full max-w-4xl max-h-[90vh] overflow-hidden glass-card"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header */}
            <div className="sticky top-0 z-10 glass-card border-b border-white/10 p-6 flex items-start justify-between gap-4">
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-3">
                  <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-medium bg-gradient-to-r from-cyan-400/20 to-purple-600/20 text-white border border-cyan-400/30">
                    <FiTag className="w-3 h-3" />
                    {article.category || 'General'}
                  </span>
                  <span className="flex items-center gap-1 text-sm text-text-light">
                    <FiClock className="w-4 h-4" />
                    {new Date(article.createdAt).toLocaleDateString('en-US', {
                      month: 'long',
                      day: 'numeric',
                      year: 'numeric'
                    })}
                  </span>
                </div>
                <h2 className="text-3xl font-bold text-white leading-tight">
                  {article.title}
                </h2>
              </div>
              
              <div className="flex items-center gap-2">
                <motion.button
                  whileHover={{ scale: 1.1, rotate: 15 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={() => onSave(article._id)}
                  className={`p-3 rounded-full transition-all ${
                    isSaved 
                      ? 'bg-gradient-to-r from-cyan-400 to-purple-600 shadow-lg' 
                      : 'glass-card hover:bg-white/10'
                  }`}
                >
                  <FiBookmark className={`w-5 h-5 ${isSaved ? 'fill-current text-white' : 'text-white'}`} />
                </motion.button>
                
                <motion.button
                  whileHover={{ scale: 1.1, rotate: 90 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={onClose}
                  className="p-3 rounded-full glass-card hover:bg-red-500/20 text-white hover:text-red-400 transition-colors"
                >
                  <FiX className="w-5 h-5" />
                </motion.button>
              </div>
            </div>

            {/* Content */}
            <div className="overflow-y-auto max-h-[calc(90vh-200px)] p-6">
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
                className="prose prose-invert max-w-none"
              >
                <p className="text-text-light text-lg leading-relaxed whitespace-pre-line">
                  {article.content}
                </p>
              </motion.div>

              {/* Tags */}
              {article.tags && article.tags.length > 0 && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 }}
                  className="mt-8 pt-6 border-t border-white/10"
                >
                  <h3 className="text-sm font-semibold text-text-light mb-3 uppercase tracking-wide">
                    Related Topics
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {article.tags.map((tag, index) => (
                      <motion.button
                        key={index}
                        onClick={() => handleTagClick(tag)}
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        whileHover={{ scale: 1.1, y: -2 }}
                        whileTap={{ scale: 0.95 }}
                        transition={{ delay: index * 0.03 }}
                        className="px-4 py-2 rounded-full text-sm font-medium bg-gradient-to-r from-cyan-500/20 to-purple-500/20 text-cyan-300 border border-cyan-400/40 hover:border-cyan-400 hover:from-cyan-500/30 hover:to-purple-500/30 hover:shadow-lg hover:shadow-cyan-400/20 transition-all"
                      >
                        {tag}
                      </motion.button>
                    ))}
                  </div>
                </motion.div>
              )}
            </div>

            {/* Footer */}
            {article.url && (
              <div className="sticky bottom-0 glass-card border-t border-white/10 p-6">
                <motion.a
                  href={article.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="flex items-center justify-center gap-2 w-full holo-button py-3"
                >
                  <FiExternalLink className="w-5 h-5" />
                  <span>View Original Source</span>
                </motion.a>
              </div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default ArticleModal;