const axios = require('axios');

const fetchExternalData = async (query) => {
  try {
    // Using NewsAPI for articles (free tier available)
    const newsApiKey = process.env.NEWS_API_KEY || '9f38bb87f50e4d959a26f70bef38a36d';
    
    const response = await axios.get('https://newsapi.org/v2/everything', {
      params: {
        q: query,
        sortBy: 'publishedAt',
        language: 'en',
        pageSize: 10,
        apiKey: newsApiKey
      }
    });

    const articles = response.data.articles.map(article => ({
      title: article.title,
      description: article.description,
      content: article.content,
      source: article.source.name,
      externalUrl: article.url,
      imageUrl: article.urlToImage,
      publishedAt: article.publishedAt,
      isOfflineContent: false
    }));

    return articles;
  } catch (err) {
    console.error('Error fetching external data:', err.message);
    return [];
  }
};

module.exports = fetchExternalData;