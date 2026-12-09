const https = require('https');
const http = require('http');

module.exports = async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, X-Hub-Signature-256');

  if (req.method === 'OPTIONS') {
    return res.status(200).end();
  }

  const origin = (process.env.WABA_BACKEND_ORIGIN || 'https://129-154-242-55.sslip.io').replace(/\/+$/, '');
  const qs = req.url && req.url.includes('?') ? req.url.slice(req.url.indexOf('?')) : '';
  const targetUrl = `${origin}/webhook${qs}`;

  try {
    const rawChunks = [];
    if (req.method === 'POST') {
      for await (const chunk of req) {
        rawChunks.push(typeof chunk === 'string' ? Buffer.from(chunk) : chunk);
      }
    }
    const rawBody = Buffer.concat(rawChunks);

    const headers = {};
    if (req.headers['content-type']) headers['Content-Type'] = req.headers['content-type'];
    if (req.headers['x-hub-signature-256']) headers['X-Hub-Signature-256'] = req.headers['x-hub-signature-256'];

    const parsed = new URL(targetUrl);
    const client = parsed.protocol === 'http:' ? http : https;

    const upstream = await new Promise((resolve, reject) => {
      const upReq = client.request(parsed, { method: req.method, headers, timeout: 9000 }, (upRes) => {
        const chunks = [];
        upRes.on('data', (c) => chunks.push(c));
        upRes.on('end', () => resolve({
          status: upRes.statusCode || 200,
          contentType: upRes.headers['content-type'] || 'text/plain',
          body: Buffer.concat(chunks)
        }));
      });
      upReq.on('timeout', () => upReq.destroy(new Error('Upstream timeout')));
      upReq.on('error', reject);
      if (req.method === 'POST' && rawBody.length > 0) upReq.write(rawBody);
      upReq.end();
    });

    res.setHeader('Content-Type', upstream.contentType);
    return res.status(upstream.status).send(upstream.body);
  } catch (err) {
    console.error('[Vercel Webhook Proxy Error]:', err.message);
    return res.status(502).json({ error: 'Upstream proxy error' });
  }
};

module.exports.config = {
  api: {
    bodyParser: false
  }
};
