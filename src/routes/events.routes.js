
const express = require('express');
const router = express.Router();
const { v4: uuidv4 } = require('uuid');

let eventsDB = [];

// GET all events
router.get('/', (req, res) => {
  res.json(eventsDB);
});

// POST create event
router.post('/', (req, res) => {
  const { title, description, date, capacity } = req.body;
  if(!title || !date) return res.status(400).json({ error: "title and date required" });
  const ev = { id: uuidv4(), title, description: description||'', date, capacity: capacity||0, createdAt: Date.now() };
  eventsDB.push(ev);
  res.status(201).json(ev);
});

// GET event by id
router.get('/:id', (req, res) => {
  const ev = eventsDB.find(e => e.id === req.params.id);
  if(!ev) return res.status(404).json({ error: "Event not found" });
  res.json(ev);
});

module.exports = router;
