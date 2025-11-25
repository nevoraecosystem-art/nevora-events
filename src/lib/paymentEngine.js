
function calculateSplit(total, affiliateId, ambassadorId) {
  const platformFee = +(total * 0.10).toFixed(2); // 10% platform
  const affiliate = affiliateId ? +(total * 0.05).toFixed(2) : 0; // 5%
  const ambassador = ambassadorId ? +(total * 0.03).toFixed(2) : 0; // 3%
  const producer = +(total - platformFee - affiliate - ambassador).toFixed(2);
  return {
    platform: platformFee,
    affiliate,
    ambassador,
    producerReceives: producer,
    total
  };
}

module.exports = { calculateSplit };
