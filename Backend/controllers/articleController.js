import Article from '../models/Article.js';

// @desc    Fetch all articles OR search by keyword
const getArticles = async (req, res) => {
  try {
    const keyword = req.query.search
      ? { $text: { $search: req.query.search } }
      : {};
    const articles = await Article.find({ ...keyword }).sort({ createdAt: -1 });
    res.status(200).json({ success: true, count: articles.length, data: articles });
  } catch (error) {
    res.status(500).json({ success: false, error: 'Server Error' });
  }
};

// @desc    Fetch articles by a specific category
const getArticlesByCategory = async (req, res) => {
  try {
    // We use a case-insensitive regex to match the category
    const articles = await Article.find({ category: { $regex: new RegExp(`^${req.params.categoryName}$`, 'i') } });
    if (articles.length === 0) {
      return res.status(404).json({ success: false, error: 'No articles found in this category' });
    }
    res.status(200).json({ success: true, count: articles.length, data: articles });
  } catch (error) {
    res.status(500).json({ success: false, error: 'Server Error' });
  }
};

// @desc    Fetch a single article by its ID
const getArticleById = async (req, res) => {
  try {
    const article = await Article.findById(req.params.id);
    if (article) {
      res.status(200).json({ success: true, data: article });
    } else {
      res.status(404).json({ success: false, error: 'Article not found' });
    }
  } catch (error) {
    res.status(500).json({ success: false, error: 'Server Error' });
  }
};

export { getArticles, getArticlesByCategory, getArticleById };