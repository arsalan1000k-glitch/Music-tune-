const express = require('express');
const cors = require('cors');
const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());

app.get('/', (req, res) => {
    res.send('Music backend is running!');
});

app.get('/search', async (req, res) => {
    const query = req.query.q;
    if (!query) {
        return res.status(400).json({ error: 'Search query missing' });
    }
    res.json({ query: query, results: [] });
});

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
      
