const express = require('express');
const cors = require('cors');
const { Pool } = require('pg');

const app = express();
app.use(cors());
app.use(express.json());

const pool = new Pool({
  host: 'db',
  user: 'postgres',
  password: 'postgres',
  database: 'game2048',
});

app.get('/api/leaderboard', async (req, res) => {
  try {
    const result = await pool.query('SELECT player, score FROM leaderboard ORDER BY score DESC LIMIT 10');
    res.json(result.rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({error: 'Database error'});
  }
});

app.post('/api/leaderboard', async (req, res) => {
  const { player, score } = req.body;
  try {
    await pool.query('INSERT INTO leaderboard (player, score) VALUES ($1, $2)', [player, score]);
    res.json({status: 'ok'});
  } catch (err) {
    console.error(err);
    res.status(500).json({error: 'Insert error'});
  }
});

app.listen(4000, () => console.log('Backend running on port 4000'));