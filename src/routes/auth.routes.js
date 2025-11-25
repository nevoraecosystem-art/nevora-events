
const express = require('express');
const router = express.Router();
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const { createUser, getUserByEmail } = require('../models/user.model');

router.post('/signup', async (req, res) => {
  try {
    const { name, email, password } = req.body;
    if(!name || !email || !password) return res.status(400).json({ error: "Campos obrigatórios" });

    const existing = getUserByEmail(email);
    if(existing) return res.status(400).json({ error: "Email já cadastrado" });

    const user = await createUser(name, email, password, 'user');
    return res.status(201).json({ message: "Conta criada com sucesso", userId: user.id });
  } catch(err) {
    console.error(err);
    return res.status(500).json({ error: "Erro no servidor" });
  }
});

router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = getUserByEmail(email);
    if(!user) return res.status(404).json({ error: "Usuário não encontrado" });

    const match = await bcrypt.compare(password, user.password);
    if(!match) return res.status(401).json({ error: "Senha incorreta" });

    const token = jwt.sign({ id: user.id, email: user.email, role: user.role }, process.env.JWT_SECRET || 'dev_secret', { expiresIn: '7d' });
    return res.json({ message: "Login ok", token });
  } catch(err) {
    console.error(err);
    return res.status(500).json({ error: "Erro no servidor" });
  }
});

module.exports = router;
