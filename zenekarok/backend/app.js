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


// 6. Összes zenekar lekérdezése
app.get('/api/zenekar', async (req, res) => {
  try {
    const [rows] = await pool.query(
      'SELECT id, nev, stilus_id, orszag, varos, aktiv_evek, tagok, legsikeresebb_album, kep_url FROM zenekarok'
    );
    res.status(200).json(rows);
  } catch (err) {
    res.status(500).json({ error: 'Adatbázis hiba történt.' });
  }
});

// 7. Új zenekar rögzítése
app.post('/api/ujzenekar', async (req, res) => {
  try {
    const {
      nev,
      stilus_id,
      orszag,
      varos,
      aktiv_evek,
      tagok,
      legsikeresebb_album,
      kep_url
    } = req.body;

    if (
      !nev ||
      stilus_id === undefined ||
      stilus_id === null ||
      !orszag ||
      !varos ||
      !aktiv_evek ||
      !tagok ||
      !legsikeresebb_album ||
      !kep_url
    ) {
      return res.status(400).json('Hiányos adatok.');
    }

    const [result] = await pool.query(
      `INSERT INTO zenekarok 
        (nev, stilus_id, orszag, varos, aktiv_evek, tagok, legsikeresebb_album, kep_url) 
       VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
      [nev, stilus_id, orszag, varos, aktiv_evek, tagok, legsikeresebb_album, kep_url]
    );

    res.status(201).json({ id: result.insertId });
  } catch (err) {
    res.status(500).json({ error: 'Adatbázis hiba történt.' });
  }
});

// 8. Zenei stílusok lekérdezése
app.get('/api/stilus', async (req, res) => {
  try {
    const [rows] = await pool.query('SELECT id, stilus_neve FROM stilusok');
    res.status(200).json(rows);
  } catch (err) {
    res.status(500).json({ error: 'Adatbázis hiba történt.' });
  }
});

app.listen(PORT, () => {
  console.log(`Szerver fut: http://localhost:${PORT}`);
});