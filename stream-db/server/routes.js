const express = require('express');
const router = express.Router();
const db = require('./db');

// Get all content (with optional genre filtering)
router.get('/content', async (req, res) => {
  try {
    const { genre } = req.query;
    let query = `
      SELECT c.*, GROUP_CONCAT(g.name) as genres 
      FROM content c
      LEFT JOIN content_genres cg ON c.content_id = cg.content_id
      LEFT JOIN genres g ON cg.genre_id = g.genre_id
    `;
    let params = [];

    if (genre) {
      query += ` WHERE g.name = ?`;
      params.push(genre);
    }

    query += ` GROUP BY c.content_id`;

    const [rows] = await db.query(query, params);
    res.json(rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Database error' });
  }
});

// Get content by ID
router.get('/content/:id', async (req, res) => {
  try {
    const [rows] = await db.query('SELECT * FROM content WHERE content_id = ?', [req.params.id]);
    if (rows.length === 0) return res.status(404).json({ error: 'Content not found' });
    res.json(rows[0]);
  } catch (err) {
    res.status(500).json({ error: 'Database error' });
  }
});

// Get watch history for a user
router.get('/history/:userId', async (req, res) => {
  try {
    const query = `
      SELECT wh.history_id, wh.watched_at, c.* 
      FROM watch_history wh
      JOIN content c ON wh.content_id = c.content_id
      WHERE wh.user_id = ?
      ORDER BY wh.watched_at DESC
    `;
    const [rows] = await db.query(query, [req.params.userId]);
    res.json(rows);
  } catch (err) {
    res.status(500).json({ error: 'Database error' });
  }
});

// Add to watch history
router.post('/history', async (req, res) => {
  try {
    const { user_id, content_id } = req.body;
    if (!user_id || !content_id) return res.status(400).json({ error: 'Missing user_id or content_id' });

    await db.query('INSERT INTO watch_history (user_id, content_id) VALUES (?, ?)', [user_id, content_id]);
    res.status(201).json({ message: 'Added to history' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Database error' });
  }
});

// Get Genres
router.get('/genres', async (req, res) => {
  try {
    const [rows] = await db.query('SELECT * FROM genres');
    res.json(rows);
  } catch (err) {
    res.status(500).json({ error: 'Database error' });
  }
});

// Signup Endpoint
router.post('/signup', async (req, res) => {
  try {
    const { username, email, password } = req.body;
    if (!username || !email || !password) {
      return res.status(400).json({ error: 'All fields are required' });
    }
    await db.query('INSERT INTO users (username, email, password) VALUES (?, ?, ?)', [username, email, password]);
    res.status(201).json({ message: 'User created' });
  } catch (err) {
    if (err.code === 'ER_DUP_ENTRY') {
      return res.status(409).json({ error: 'Username or email already exists' });
    }
    console.error(err);
    res.status(500).json({ error: 'Database error' });
  }
});

// Login Endpoint
router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body;
    // VERY BASIC AUTH - In production use bcrypt
    const [rows] = await db.query('SELECT * FROM users WHERE email = ? AND password = ?', [email, password]);
    
    if (rows.length > 0) {
      res.json({ message: 'Login successful', user: rows[0] });
    } else {
      res.status(401).json({ error: 'Invalid credentials' });
    }
  } catch (err) {
    res.status(500).json({ error: 'Database error' });
  }
});

// Watch Providers Endpoint
const axios = require('axios');
router.get('/watch-providers', async (req, res) => {
  try {
    const { title } = req.query;
    if (!title) return res.status(400).json({ error: 'Title is required' });

    const apiKey = process.env.TMDB_API_KEY;
    if (!apiKey) {
      console.warn('TMDB_API_KEY is missing');
      return res.json({ link: null }); 
    }

    // 1. Search for the movie/show
    const searchUrl = `https://api.themoviedb.org/3/search/multi?api_key=${apiKey}&query=${encodeURIComponent(title)}`;
    const searchRes = await axios.get(searchUrl);
    
    if (searchRes.data.results.length === 0) {
      return res.json({ link: null });
    }

    const firstResult = searchRes.data.results[0];
    const mediaType = firstResult.media_type; // 'movie' or 'tv'
    const tmdbId = firstResult.id;

    // 2. Get Watch Providers
    // https://api.themoviedb.org/3/movie/{movie_id}/watch/providers?api_key=<<api_key>>
    const providerUrl = `https://api.themoviedb.org/3/${mediaType}/${tmdbId}/watch/providers?api_key=${apiKey}`;
    const providerRes = await axios.get(providerUrl);
    
    const results = providerRes.data.results;
    // Default to US or generic link
    // The link usually goes to TMDB's generic watch page which nicely lists all services
    // Or we can try to pick a specific country like 'IN' (India) or 'US'
    const countryData = results.IN || results.US || Object.values(results)[0];

    if (countryData && countryData.link) {
       res.json({ link: countryData.link });
    } else {
       res.json({ link: null });
    }

  } catch (err) {
    console.error('TMDB API Error:', err.message);
    res.json({ link: null, error: 'Failed to fetch external sources' });
  }
});

module.exports = router;
