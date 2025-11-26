require('dotenv').config();

const express = require('express');
const cors = require('cors');
const Parser = require('rss-parser');
const NodeCache = require('node-cache');

const app = express();
const PORT = process.env.PORT || 5000;
const parser = new Parser();
const cache = new NodeCache({ stdTTL: 600 }); // cache for 10 minutes

app.use(cors());

const feedUrls = [
  'https://agrilinks.org/rss.xml',
  'https://farmbizafrica.com/feed/',
  'https://www.agriculture.com/rss.xml'
];

app.get('/api/articles', async (req, res) => {
  try {
    // Check cache first
    const cachedArticles = cache.get('articles');
    if (cachedArticles) return res.json(cachedArticles);

    // Fetch all feeds concurrently and handle errors individually
    const feedPromises = feedUrls.map(async (url) => {
      try {
        const feed = await parser.parseURL(url);
        return feed.items.slice(0, 10); // top 10 articles per feed
      } catch (err) {
        console.error(`Failed to fetch feed ${url}:`, err.message);
        return []; // return empty array if this feed fails
      }
    });

    const allFeeds = await Promise.all(feedPromises);
    const articles = allFeeds.flat();

    // Cache the result
    cache.set('articles', articles);

    res.json(articles); // always returns an array
  } catch (err) {
    console.error('Unexpected server error:', err);
    res.json([]); // fallback: always return an array, never break frontend
  }
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
