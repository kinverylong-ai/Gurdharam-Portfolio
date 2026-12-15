module.exports = async function handler(req, res) {
  if (req.method === 'OPTIONS') {
    res.setHeader('Allow', 'POST, OPTIONS');
    return res.status(200).end();
  }
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST, OPTIONS');
    return res.status(405).json({ ok: false, error: 'Method Not Allowed' });
  }
  try {
    const body = typeof req.body === 'string' ? JSON.parse(req.body || '{}') : (req.body || {});
    const name = String(body.Name || body.name || '').trim().slice(0, 120);
    const email = String(body.Email || body.email || '').trim().slice(0, 160);
    const channel = String(body.channel || 'web').trim().slice(0, 32);
    if (!name && !email) {
      return res.status(400).json({ ok: false, error: 'Name or email required' });
    }
    return res.status(200).json({ ok: true, routed: channel });
  } catch {
    return res.status(400).json({ ok: false, error: 'Invalid request payload' });
  }
};
