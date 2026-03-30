// index.js
function computeRiskScore(user) {
  let score = 0;
  if (user.messagesPerHour > 20) score += 25;
  if (user.linkDensity > 0.6) score += 30;
  return score;
}

console.log(computeRiskScore({ messagesPerHour: 25, linkDensity: 0.7 }));
