import mongoose from 'mongoose';

const articleSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
    trim: true,
  },
  content: {
    type: String,
    required: true,
  },
  category: {
    type: String,
    required: true,
  },
  tags: {
    type: [String],
    default: [],
  },
}, {
  timestamps: true // This automatically manages createdAt and updatedAt fields
});

// Create a text index for powerful searching across these important fields
articleSchema.index({ title: 'text', content: 'text', category: 'text', tags: 'text' });

const Article = mongoose.model('Article', articleSchema);

export default Article;