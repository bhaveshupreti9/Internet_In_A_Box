import express from 'express';
import Article from '../models/Article.js';

const router = express.Router();

// Get all articles with search, category, and tag filters
router.get('/', async (req, res) => {
  try {
    const { search, category, tag } = req.query;
    let query = {};
    
    // Text search
    if (search) {
      query.$text = { $search: search };
    }
    
    // Category filter
    if (category) {
      query.category = category;
    }
    
    // Tag filter (case-insensitive)
    if (tag) {
      query.tags = { $regex: new RegExp(tag, 'i') };
    }
    
    const articles = await Article.find(query)
      .select('title content category tags createdAt url')
      .limit(100)
      .sort({ createdAt: -1 });
      
    res.json({ 
      success: true,
      count: articles.length,
      data: articles 
    });
  } catch (error) {
    res.status(500).json({ 
      success: false,
      error: error.message 
    });
  }
});

// Get single article by ID
router.get('/:id', async (req, res) => {
  try {
    const article = await Article.findById(req.params.id);
    if (!article) {
      return res.status(404).json({ 
        success: false,
        error: 'Article not found' 
      });
    }
    res.json({ 
      success: true,
      data: article 
    });
  } catch (error) {
    res.status(500).json({ 
      success: false,
      error: error.message 
    });
  }
});

// Get all unique tags
router.get('/tags/all', async (req, res) => {
  try {
    const tags = await Article.distinct('tags');
    res.json({ 
      success: true,
      count: tags.length,
      data: tags.sort() 
    });
  } catch (error) {
    res.status(500).json({ 
      success: false,
      error: error.message 
    });
  }
});

export default router;