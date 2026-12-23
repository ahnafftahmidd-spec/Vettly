// Vettly risk score: 0 (safe) to 100 (risky). Weights are starting guesses.
function score(o) {
  const d = Number(o.d), r = Number(o.r), value = Number(o.value || 0);
  if (![d, r].every(n => Number.isInteger(n) && n >= 0 && n <= 10000) || !(value >= 0)) return null;
  const t = d + r, why = [];
  let s = 20 + 70 * r / (t + 2);
  if (!t) { s += 20; why.push('new'); }
  else if (t < 3) { s += 10; why.push('few'); }
  if (r) why.push('returns');
  if (value >= 3000) { s += 10; why.push('value'); }
  if (o.area === 'outside') { s += 5; why.push('outside'); }
  if (o.address === 'no') { s += 20; why.push('address'); }
  if (o.call === 'noanswer') { s += 25; why.push('noanswer'); }
  if (o.call === 'confirmed') { s -= 10; why.push('confirmed'); }
  if (r >= 2 && r / t >= 0.5) s = Math.max(s, 65);
  if (o.advance === 'yes') { s = Math.min(s, 10); why.push('advance'); }
  s = Math.round(Math.min(100, Math.max(0, s)));
  return { score: s, level: s >= 65 ? 'bad' : s >= 35 ? 'warn' : 'ok', why };
}

module.exports = (req, res) => {
  if (req.method !== 'POST') return res.status(405).json({ error: 'POST only' });
  let result = null;
  try { result = score(req.body || {}); } catch (e) {}
  return result ? res.status(200).json(result) : res.status(400).json({ error: 'bad input' });
};
module.exports.score = score;
