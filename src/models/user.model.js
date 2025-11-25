
const { v4: uuidv4 } = require('uuid');
const bcrypt = require('bcryptjs');

let usersDB = [];

module.exports = {
  createUser: async (name, email, password, role='user') => {
    const hashed = await bcrypt.hash(password, 10);
    const user = { id: uuidv4(), name, email, password: hashed, role, createdAt: Date.now() };
    usersDB.push(user);
    return user;
  },
  getUserByEmail: (email) => usersDB.find(u => u.email === email),
  getUserById: (id) => usersDB.find(u => u.id === id),
  _internal_db: () => usersDB
};
