import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const app = express();
const PORT = process.env.PORT || 5000;

app.use(helmet({ contentSecurityPolicy: false }));
app.use(cors());
app.use(express.json());

let donations = [
  { id: 1, listingId: 'DON-101', foodItem: 'SURPLUS BAKERY LOAVES', donorEmail: 'bakery@foodrescue.example', quantityKg: 15, category: 'Bakery & Bread' },
  { id: 2, listingId: 'DON-102', foodItem: 'COOKED RICE & CURRY', donorEmail: 'kitchen@foodrescue.example', quantityKg: 30, category: 'Cooked Meals' },
  { id: 3, listingId: 'DON-103', foodItem: 'FRESH PRODUCE BOX', donorEmail: 'market@foodrescue.example', quantityKg: 20, category: 'Fresh Produce' },
];
let nextId = 4;

app.get('/api/donations', (req, res) => res.json(donations));

app.post('/api/donations', (req, res, next) => {
  const { foodItem, donorEmail, quantityKg, category } = req.body;
  if (!foodItem || !donorEmail) {
    const err = new Error('foodItem and donorEmail are required');
    err.status = 400;
    return next(err);
  }
  const item = {
    id: nextId,
    listingId: `DON-${100 + nextId}`,
    foodItem: String(foodItem).trim().toUpperCase(),
    donorEmail: String(donorEmail).trim().toLowerCase(),
    quantityKg: Number(quantityKg) || 1,
    category: category || 'Cooked Meals',
  };
  nextId += 1;
  donations = [item, ...donations];
  res.status(201).json(item);
});

app.put('/api/donations/:id', (req, res, next) => {
  const id = Number(req.params.id);
  const idx = donations.findIndex((d) => d.id === id);
  if (idx === -1) {
    const err = new Error('Donation not found');
    err.status = 404;
    return next(err);
  }
  donations[idx] = { ...donations[idx], ...req.body };
  res.json(donations[idx]);
});

const distPath = path.join(__dirname, '../frontend/dist');
app.use(express.static(distPath));
app.get('*', (req, res, next) => {
  if (req.path.startsWith('/api')) return next();
  res.sendFile(path.join(distPath, 'index.html'));
});

app.use((req, res) => res.status(404).json({ error: 'Not found' }));
app.use((err, req, res, next) => res.status(err.status || 500).json({ error: err.message }));

app.listen(PORT, () => console.log(`App running at http://localhost:${PORT}`));
