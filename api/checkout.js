// Starts a Paystack payment. The amount is worked out here from catalog.js, never taken from the browser.
const { quote } = require('../catalog.js');
const clean = (v, n = 120) => String(v || '').trim().slice(0, n);

module.exports = async (req, res) => {
  if (req.method !== 'POST') return res.status(405).json({ error: 'Use POST' });
  if (!process.env.PAYSTACK_SECRET_KEY) return res.status(500).json({ error: 'Payments are not set up yet' });
  let q, c;
  try {
    const b = req.body || {};
    q = quote(b.items, b.method, b.promo);
    if (!q.lines.length) throw new Error('Cart is empty');
    const d = b.customer || {};
    c = { name: clean(d.name), email: clean(d.email), phone: clean(d.phone, 30), address: clean(d.address, 240), city: clean(d.city), state: clean(d.state), note: clean(d.note, 300) };
    if (!/^\S+@\S+\.\S+$/.test(c.email) || !c.name || !c.phone || !c.address || !c.city || !c.state) throw new Error('Please complete your delivery details');
  } catch (e) { return res.status(400).json({ error: e.message }); }

  const field = (display_name, variable_name, value) => ({ display_name, variable_name, value });
  try {
    const r = await fetch('https://api.paystack.co/transaction/initialize', {
      method: 'POST',
      headers: { Authorization: `Bearer ${process.env.PAYSTACK_SECRET_KEY}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        email: c.email, amount: String(q.total * 100), currency: 'NGN', // Paystack counts in kobo
        metadata: { custom_fields: [ // shown on the transaction in your Paystack dashboard
          field('Items', 'items', q.lines.map(l => `${l.qty} x ${l.name} (${l.size})`).join(', ')),
          field('Customer', 'customer_name', c.name), field('Phone', 'phone', c.phone),
          field('Deliver to', 'address', `${c.address}, ${c.city}, ${c.state}`),
          field('Delivery', 'delivery', q.method), field('Note', 'note', c.note || 'None')
        ] }
      })
    });
    const j = await r.json();
    if (!r.ok || !j.status) throw new Error(j.message);
    res.status(200).json({ access_code: j.data.access_code, reference: j.data.reference, total: q.total });
  } catch (e) {
    console.error('Paystack initialize failed:', e.message);
    res.status(502).json({ error: 'We could not start the payment. Please try again.' });
  }
};
