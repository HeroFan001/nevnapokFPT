const express = require('express');
const mysql2 = require('mysql2');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

const db = mysql2.createConnection({
  host: 'localhost',
  user: 'root',
  password: '',
  database: 'nevnapok',
  charset: 'utf8mb4'
});

db.connect(err => {
  if (err) console.error('DB kapcsolat hiba:', err);
  else console.log('DB kapcsolat OK');
});

// GET /api/names/:day/:month
app.get('/api/names/:day/:month', (req, res) => {
  const { day, month } = req.params;
  db.query(
    'SELECT name FROM name_days WHERE day = ? AND month = ?',
    [day, month],
    (err, results) => {
      if (err) return res.status(500).json({ msg: err.message });
      res.json(results.map(r => r.name));
    }
  );
});

// GET /api/dates/:name
app.get('/api/dates/:name', (req, res) => {
  const { name } = req.params;
  db.query(
    'SELECT day, month FROM name_days WHERE name = ? ORDER BY month ASC, day ASC',
    [name],
    (err, results) => {
      if (err) return res.status(500).json({ msg: err.message });
      if (results.length === 0)
        return res.status(404).json({ msg: 'Nincs találat!' });
      res.json(results);
    }
  );
});

// GET /api/info/:name
app.get('/api/info/:name', (req, res) => {
  const { name } = req.params;
  db.query(
    'SELECT * FROM name_info WHERE name = ?',
    [name],
    (err, results) => {
      if (err) return res.status(500).json({ msg: err.message });
      if (results.length === 0)
        return res.status(404).json({ msg: 'Nincs találat!' });
      res.json(results[0]);
    }
  );
});

// POST /api/info
app.post('/api/info', (req, res) => {
  const { name, gender, descr } = req.body;
  db.query(
    'INSERT INTO name_info (name, gender, descr) VALUES (?, ?, ?)',
    [name, gender, descr],
    (err, result) => {
      if (err) {
        if (err.code === 'ER_DUP_ENTRY')
          return res.status(409).json({ msg: 'A név már létezik!' });
        return res.status(500).json({ msg: err.message });
      }
      res.status(201).json({ msg: 'Sikeresen hozzáadva!' });
    }
  );
});

// DELETE /api/info/:name
app.delete('/api/info/:name', (req, res) => {
  const { name } = req.params;
  db.query(
    'DELETE FROM name_info WHERE name = ?',
    [name],
    (err, result) => {
      if (err) return res.status(500).json({ msg: err.message });
      if (result.affectedRows === 0)
        return res.status(404).json({ msg: 'Nincs találat!' });
      res.json({ msg: 'Sikeresen törölve!' });
    }
  );
});

app.listen(8000, () => console.log('Backend fut: http://localhost:8000'));
