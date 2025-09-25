const express = require('express');
const http = require('http');
const { Server } = require('socket.io');
const cors = require('cors');
const session = require('express-session');
const cookieParser = require('cookie-parser');

const app = express();
const server = http.createServer(app);

// Allow socket.io on same server
const io = new Server(server, {
  cors: {
    origin: 'http://localhost:3000', // frontend dev origin
    credentials: true
  }
});

// ----- In-memory store -----
const OPTIONS = ['Option A', 'Option B', 'Option C'];
let results = OPTIONS.reduce((acc, o) => { acc[o] = 0; return acc; }, {});
// ---------------------------

app.use(cors({ origin: 'http://localhost:3000', credentials: true }));
app.use(express.json());
app.use(cookieParser());

app.use(session({
  secret: 'replace-this-with-a-secure-secret',
  resave: false,
  saveUninitialized: true,
  cookie: { maxAge: 24*60*60*1000 } // 1 day
}));

// return options
app.get('/api/options', (req, res) => {
  return res.json({ options: OPTIONS });
});

// login (store name in session)
app.post('/api/login', (req, res) => {
  const { name } = req.body;
  if (!name || !name.trim()) return res.status(400).json({ error: 'Name required' });
  req.session.user = { name: name.trim() };
  req.session.voted = false;
  return res.json({ ok: true, user: req.session.user });
});

// session status
app.get('/api/session', (req, res) => {
  return res.json({ user: req.session.user || null, voted: !!req.session.voted, vote: req.session.vote || null });
});

// cast vote
app.post('/api/vote', (req, res) => {
  if (!req.session.user) return res.status(401).json({ error: 'Not logged in' });
  if (req.session.voted) return res.status(403).json({ error: 'Already voted this session' });

  const { option } = req.body;
  if (!OPTIONS.includes(option)) return res.status(400).json({ error: 'Invalid option' });

  results[option] = (results[option] || 0) + 1;
  req.session.voted = true;
  req.session.vote = option;

  // broadcast updated results
  io.emit('results', results);

  return res.json({ ok: true, results });
});

// get results
app.get('/api/results', (req, res) => {
  return res.json({ results });
});

// reset (for testing only)
app.post('/api/reset', (req, res) => {
  results = OPTIONS.reduce((acc, o) => { acc[o] = 0; return acc; }, {});
  io.emit('results', results);
  return res.json({ ok: true });
});

// socket.io handlers
io.on('connection', (socket) => {
  console.log('Socket connected', socket.id);
  // send current results immediately
  socket.emit('results', results);
  socket.on('disconnect', () => console.log('Socket disconnected', socket.id));
});

const PORT = process.env.PORT || 5001;
server.listen(PORT, () => console.log('Server listening on', PORT));
