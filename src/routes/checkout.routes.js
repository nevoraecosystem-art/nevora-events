
const express = require('express');
const router = express.Router();
const { calculateSplit } = require('../lib/paymentEngine');
const { v4: uuidv4 } = require('uuid');

let transactions = [];

router.post('/', (req, res) => {
  const { buyerId, eventId, amount, affiliateId, ambassadorId } = req.body;
  if(!buyerId || !eventId || !amount) return res.status(400).json({ error: "buyerId, eventId, amount required" });

  const total = Number(amount);
  const split = calculateSplit(total, affiliateId, ambassadorId);

  const txn = {
    id: uuidv4(),
    buyerId, eventId, amount: total, split, createdAt: Date.now()
  };
  transactions.push(txn);

  res.status(201).json({ message: "Checkout simulated", transaction: txn });
});

module.exports = router;
