const express = require('express');
const cors = require('cors');
const mysql = require('mysql2/promise');
require('dotenv').config();

const app = express();
const PORT = Number(process.env.PORT) || 3000;

app.use(cors());
app.use(express.json());

const pool = mysql.createPool({
  host: process.env.DB_HOST || 'localhost',
  port: Number(process.env.DB_PORT) || 3307,
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD || '',
  database: process.env.DB_NAME || 'rock_zenekarok_70s'
});


// 6.
app.get('/api/zenekar', async (req, res) => {
  try {
    const [rows] = await pool.query('');
    res.status(200).json(rows);
  } catch (err) {
    res.status(500).json({ error: 'Adatbázis hiba történt.' });
  }
});

//7.
app.get('/api/zenekar', async (req, res) => {
    try {
      const [rows] = await pool.query('');
      res.status(200).json(rows);
    } catch (err) {
      res.status(500).json({ error: 'Adatbázis hiba történt.' });
    }
  });
// 8.
app.get('/api/zenekar', async (req, res) => {
  try {
    const [rows] = await pool.query('');
    res.status(200).json(rows);
  } catch (err) {
    res.status(500).json({ error: 'Adatbázis hiba történt.' });
  }
});


app.listen(PORT, () => {
  console.log(`Szerver fut: http://localhost:${PORT}`);
});