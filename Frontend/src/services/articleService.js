import api from './api';

export const articleService = {
  // Get all articles with optional search and filter
  getArticles: (search = '', category = '', page = 1, limit = 10) => {
    const params = { page, limit };
    if (search) params.search = search;
    if (category) params.category = category;
    
    return api.get('/articles', { params });
  },

  // Get single article by ID
  getArticle: (id) => {
    return api.get(`/articles/${id}`);
  },

  // Get external news articles
  getExternalNews: (query = 'technology', pageSize = 10) => {
    // FIX: Using the 'params' object for consistency and safety.
    // Axios will automatically create the correct query string from this object.
    const params = { query, pageSize };
    return api.get('/articles/external', { params });
  },

  // Create new article (protected)
  createArticle: (articleData) => {
    return api.post('/articles', articleData);
  },

  // Update article (protected)
  updateArticle: (id, articleData) => {
    return api.put(`/articles/${id}`, articleData);
  },

  // Delete article (protected)
  deleteArticle: (id) => {
    return api.delete(`/articles/${id}`);
  },

  // Increment article views
  incrementViews: (id) => {
    return api.patch(`/articles/${id}/views`);
  },

  // Search articles with advanced filters
  searchArticles: (filters) => {
    return api.get('/articles/search', { params: filters });
  }
};