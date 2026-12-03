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
  database: process.env.DB_NAME || 'naprendszer'
});

// 3. feladat: Osszes bolygo lekerdezese
app.get('/bolygok', async (req, res) => {
  try {
    const [rows] = await pool.query('SELECT * FROM bolygok ORDER BY bolygo_id ASC');
    res.status(200).json(rows);
  } catch (err) {
    res.status(500).json({ error: 'Adatbazis hiba tortent.' });
  }
});

app.get('/api/bolygok', async (req, res) => {
  try {
    const [rows] = await pool.query('SELECT * FROM bolygok ORDER BY bolygo_id ASC');
    res.status(200).json(rows);
  } catch (err) {
    res.status(500).json({ error: 'Adatbazis hiba tortent.' });
  }
});

app.delete('/torles/:id', async (req, res) => {
    try {
      const [result] = await pool.query('DELETE FROM bolygok WHERE bolygo_id = ?', [req.params.id]);
  
      if (result.affectedRows === 0) {
        return res.status(404).json({ message: 'Nincs ilyen bolygó az adatbázisban.' });
      }
  
      res.status(200).json({ message: 'Sikeres törlés!' });
    } catch (err) {
      res.status(500).json({ error: 'Adatbázis hiba történt.' });
    }
  });


  // 6. feladat: Uj bolygo felvetele
app.post('/ujbolygo', async (req, res) => {
    const { neve, tipus_id, tomeg, egyenlitori_sugar, holdak_szama, nap_tavolsag, fold_tavolsag, leiras } = req.body;
  
    if (!neve) {
      return res.status(400).json({ error: 'A név megadása kötelező' });
    }
  
    try {
      const [result] = await pool.query(
        'INSERT INTO bolygok (neve, tipus_id, tomeg, egyenlitori_sugar, holdak_szama, nap_tavolsag, fold_tavolsag, leiras) VALUES (?, ?, ?, ?, ?, ?, ?, ?)',
        [neve, tipus_id, tomeg, egyenlitori_sugar, holdak_szama, nap_tavolsag, fold_tavolsag, leiras]
      );
  
      res.status(201).json({ message: 'Sikeres beszúrás!', bolygo_id: result.insertId });
    } catch (err) {
      res.status(500).json({ error: 'Adatbázis hiba történt.' });
    }
  });

  
app.listen(PORT, () => {
    console.log(`Szerver fut: http://localhost:${PORT}`);
  });
