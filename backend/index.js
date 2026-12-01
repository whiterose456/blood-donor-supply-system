const path = require('path');
const express = require('express');
const cors = require('cors');
require('dotenv').config({ path: path.join(__dirname, '.env') });
const pool = require('./db');

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors({ origin: '*' }));
app.use(express.json());

async function handleQuery(res, sql, resourceName) {
  try {
    const { rows } = await pool.query(sql);
    res.json(rows);
  } catch (err) {
    // 🔥 THIS WILL PRINT THE EXACT REASON IT FAILS
    console.error(`\n❌ Error fetching ${resourceName}:`);
    console.log(err);
    res.status(500).json({ error: `Failed to fetch ${resourceName}` });
  }
}

// Route 1: Inventory
app.get('/api/inventory', (_req, res) =>
  handleQuery(
    res,
    `SELECT bi.id, h.name, bi.blood_type, bi.quantity
     FROM blood_inventory bi
     JOIN hospitals h ON bi.hospital_id = h.id`,
    'blood inventory'
  )
);

// Route 2: Requests
app.get('/api/requests', (_req, res) =>
  handleQuery(
    res,
    `SELECT dr.id, h.name, dr.blood_type, dr.qty_needed, dr.urgency
     FROM donation_requests dr
     JOIN hospitals h ON dr.hospital_id = h.id`,
    'donation requests'
  )
);

// Route 3: Create donation request
app.post('/api/requests', async (req, res) => {
  const { hospitalId, blood_type, qty_needed, urgency } = req.body;
  if (hospitalId == null || !blood_type || qty_needed == null || !urgency) {
    return res.status(400).json({
      error: 'hospitalId, blood_type, qty_needed, and urgency are required',
    });
  }

  try {
    const { rows } = await pool.query(
      `INSERT INTO donation_requests (hospital_id, blood_type, qty_needed, urgency)
       VALUES ($1, $2, $3, $4)
       RETURNING *`,
      [hospitalId, blood_type, qty_needed, urgency]
    );
    res.status(201).json(rows[0]);
  } catch (err) {
    console.error('\n❌ Error creating donation request:');
    console.log(err);
    res.status(500).json({ error: 'Failed to create donation request' });
  }
});

// Route 4: Delete donation request
app.delete('/api/requests/:id', async (req, res) => {
  try {
    const { rows } = await pool.query(
      'DELETE FROM donation_requests WHERE id = $1 RETURNING *',
      [req.params.id]
    );
    if (rows.length === 0) {
      return res.status(404).json({ error: 'Donation request not found' });
    }
    res.json({ message: 'Donation request deleted', deleted: rows[0] });
  } catch (err) {
    console.error('\n❌ Error deleting donation request:');
    console.log(err);
    res.status(500).json({ error: 'Failed to delete donation request' });
  }
});

// Route 5: Update inventory quantity
app.put('/api/inventory/:id', async (req, res) => {
  const { quantity } = req.body;
  if (quantity == null || Number.isNaN(Number(quantity))) {
    return res.status(400).json({ error: 'A valid quantity is required' });
  }

  try {
    const { rows } = await pool.query(
      'UPDATE blood_inventory SET quantity = $1 WHERE id = $2 RETURNING *',
      [Number(quantity), req.params.id]
    );
    if (rows.length === 0) {
      return res.status(404).json({ error: 'Inventory record not found' });
    }
    res.json(rows[0]);
  } catch (err) {
    console.error('\n❌ Error updating inventory quantity:');
    console.log(err);
    res.status(500).json({ error: 'Failed to update inventory quantity' });
  }
});

// Test route
app.get('/', (req, res) => {
  res.send('API is running. Go to /api/inventory or /api/requests');
});

app.listen(PORT, () => {
  console.log(`🚀 Server is running on port ${PORT}`);
});