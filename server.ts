import express from 'express';
import { createServer as createViteServer } from 'vite';
import fs from 'fs';
import path from 'path';

const app = express();
const PORT = 3000;

app.use(express.json());

const DB_FILE = path.resolve(process.cwd(), 'dev.db.json');

// Initialize JSON DB
if (!fs.existsSync(DB_FILE)) {
  fs.writeFileSync(DB_FILE, JSON.stringify({ nodes: [] }, null, 2));
}

function getDb() {
  const data = fs.readFileSync(DB_FILE, 'utf-8');
  return JSON.parse(data);
}

function saveDb(data: any) {
  fs.writeFileSync(DB_FILE, JSON.stringify(data, null, 2));
}

function computeScore(node: any) {
  const urgency = node.urgency || 0;
  const decay = node.decay || 0;
  const dependency = node.dependency || 0;
  const opportunity = node.opportunity || 0;
  const momentum = node.momentum || 0;

  return (
    urgency * 0.35 +
    decay * 0.25 +
    dependency * 0.15 +
    opportunity * 0.15 +
    momentum * 0.10
  );
}

// API Routes
app.get('/api/nodes', (req, res) => {
  const db = getDb();
  res.json(db.nodes);
});

app.post('/api/nodes', (req, res) => {
  const data = req.body;
  const score = computeScore(data);
  const now = new Date().toISOString();
  
  const newNode = {
    ...data,
    id: data.id || Math.random().toString(36).substring(2, 9),
    score,
    status: data.status || 'ACTIVE',
    progress: data.progress || 0,
    lastTouched: data.lastTouched || now,
    createdAt: now,
    updatedAt: now,
  };

  const db = getDb();
  db.nodes.push(newNode);
  saveDb(db);

  res.json(newNode);
});

app.patch('/api/nodes/:id', (req, res) => {
  const db = getDb();
  const index = db.nodes.findIndex((n: any) => n.id === req.params.id);
  
  if (index !== -1) {
    db.nodes[index] = { ...db.nodes[index], ...req.body, updatedAt: new Date().toISOString() };
    db.nodes[index].score = computeScore(db.nodes[index]);
    saveDb(db);
    res.json(db.nodes[index]);
  } else {
    res.status(404).json({ error: 'Node not found' });
  }
});

async function startServer() {
  // Vite middleware for development
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
