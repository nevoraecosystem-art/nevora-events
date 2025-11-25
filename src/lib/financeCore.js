
const { _dump } = require('./tokenModels');

function getPlatformSummary() {
  const balances = _dump();
  let totalBalances = 0;
  for(const k of Object.keys(balances)) totalBalances += balances[k].balance;
  return { totalUserBalances: totalBalances, usersCount: Object.keys(balances).length };
}

module.exports = { getPlatformSummary };
