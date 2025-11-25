
let TokenBalanceDB = {}; // userId -> { balance, locked }

function ensure(userId) {
  if(!TokenBalanceDB[userId]) TokenBalanceDB[userId] = { balance: 0, locked: 0 };
  return TokenBalanceDB[userId];
}

function getBalance(userId) {
  ensure(userId);
  return TokenBalanceDB[userId];
}

function credit(userId, amount) {
  ensure(userId);
  TokenBalanceDB[userId].balance += Number(amount);
}

function debit(userId, amount) {
  ensure(userId);
  if(TokenBalanceDB[userId].balance < amount) throw new Error('Insufficient funds');
  TokenBalanceDB[userId].balance -= Number(amount);
}

function _dump() { return TokenBalanceDB; }

module.exports = { getBalance, credit, debit, _dump };
