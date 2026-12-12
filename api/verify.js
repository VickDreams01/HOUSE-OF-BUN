// Asks Paystack whether a payment really went through.
module.exports = async (req, res) => {
  const ref = String((req.query && req.query.reference) || '');
  if (!/^[\w.=-]{4,100}$/.test(ref)) return res.status(400).json({ error: 'Missing reference' });
  try {
    const r = await fetch(`https://api.paystack.co/transaction/verify/${encodeURIComponent(ref)}`, {
      headers: { Authorization: `Bearer ${process.env.PAYSTACK_SECRET_KEY}` }
    });
    const j = await r.json();
    if (!r.ok || !j.status) throw new Error(j.message);
    res.status(200).json({ status: j.data.status, amount: j.data.amount / 100, currency: j.data.currency });
  } catch (e) {
    console.error('Paystack verify failed:', e.message);
    res.status(502).json({ error: 'Could not confirm the payment yet' });
  }
};
