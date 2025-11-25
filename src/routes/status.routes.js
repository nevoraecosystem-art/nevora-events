
const express = require('express');
const router = express.Router();

router.get('/', (req, res) => {
  res.json({
    status: "online",
    message: "🔥 Nevora Events API está funcionando!",
    timestamp: Date.now()
  });
});

module.exports = router;
