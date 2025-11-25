
// NEVORA EVENTS - Server (scaffold)
const express = require('express');
const cors = require('cors');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());
app.use(express.static('public'));

// routes
const statusRoutes = require('./src/routes/status.routes');
const authRoutes = require('./src/routes/auth.routes');
const eventsRoutes = require('./src/routes/events.routes');
const checkoutRoutes = require('./src/routes/checkout.routes');

app.use('/api/status', statusRoutes);
app.use('/api/auth', authRoutes);
app.use('/api/events', eventsRoutes);
app.use('/api/checkout', checkoutRoutes);

// root
app.get('/', (req, res) => {
  res.sendFile(__dirname + '/public/index.html');
});

app.listen(PORT, () => {
  console.log(`🚀 Nevora Events server running on port ${PORT}`);
});
