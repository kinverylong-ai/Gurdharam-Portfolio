#!/usr/bin/env node
/**
 * Complete Local Host Server for Gurdharam Enterprise static production build.
 * Supports extensionless clean URLs, HEAD router checks, HTTP 206 video byte-range streaming,
 * responsive image query cache, and local /api/contact inquiry logging.
 */

const crypto = require('crypto');
const fs = require('fs');
const http = require('http');
const path = require('path');

const PORT = Number(process.env.PORT || 3000);
const HOST = process.env.HOST || '0.0.0.0';
const PUBLIC_DIR = __dirname;
const FRAMER_Q_DIR = path.join(PUBLIC_DIR, '_framer', '__q');
const LEADS_LOG = path.join(PUBLIC_DIR, 'scratch', 'local_leads.jsonl');

const DENIED_PREFIXES = [
  '/scratch',
  '/_orig_bak',
  '/site-media-export',
  '/gurdharam-video-production-kit',
  '/.vercelignore',
  '/.git',
];

const REDIRECTS_301 = {
  '/blog/dpdp-act-compliant-air-gapped-llm-legal-tech': '/blog/dpdp-air-gapped-legal-llm',
  '/blog/sarvam-indic-voice-ai-telephony-agent': '/blog/sarvam-indic-voice-ai-telephony',
  '/blog/local-gpu-llm-quantization-mcp-legal-server': '/blog/local-gpu-llm-quantization-mcp',
  '/blog/automated-1080p60-videogen-pipeline': '/blog/github-actions-1080p60-video-pipeline',
  '/blog/high-ticket-webgl-3d-spatial-digital-twin': '/blog/neovrit-webgl-digital-twin',
  '/blog/offline-ai-crop-disease-scanner-flutter': '/blog/fasal-doctor-offline-crop-disease-app',
  '/blog/static-prerendered-react-edge-cdn': '/blog/affordable-business-website-development-india',
  '/blog/threejs-webgl-performance-mobile-optimization': '/blog/threejs-mobile-dpr-optimization',
  '/blog/meta-whatsapp-cloud-api-webhook-architecture': '/blog/whatsapp-cloud-api-hmac-webhook',
  '/blog/flutter-escpos-bluetooth-thermal-printer-offline': '/blog/doodhisaab-offline-dairy-ledger',
  '/blog/webrtc-audioworklet-voice-ai-sub-300ms-latency': '/blog/webrtc-audioworklet-silero-vad',
  '/case-studies/doodhisaab': '/blog/doodhisaab-offline-dairy-ledger',
  '/case-studies/fasal-doctor': '/blog/fasal-doctor-offline-crop-disease-app',
  '/case-studies/takemyinterview-ai': '/blog/takemyinterview-ai-mock-interviews',
  '/case-studies/kirat-interior': '/blog/kirat-interior-local-seo-express',
  '/case-studies/bioprac': '/blog/bioprac-precision-health-webgl',
  '/case-studies/branders': '/blog/branders-bespoke-automotive-showcase',
  '/case-studies/solum-minerals': '/blog/solum-minerals-3d-bio-fertilizer',
  '/case-studies/dreamheights': '/blog/dream-heights-luxury-residences-bathinda',
  '/about': '/blog/founders-identities-gurdharam-manveer',
  '/developer-directory': '/blog',
  '/services': '/products',
  '/websites': '/products/orionix',
  '/case-studies/neovrit': '/blog/neovrit-webgl-digital-twin',
  '/services/web-development': '/products/orionix',
  '/services/ai-automation': '/products/fizens',
  '/services/ai-voice-agents': '/blog/ai-voice-agents-telephony-india',
  '/services/multilingual-voice-ai-telephony': '/blog/sarvam-indic-voice-ai-telephony',
  '/services/local-gpu-llm-quantization': '/blog/local-gpu-llm-quantization-mcp',
  '/services/automated-video-generation-engine': '/blog/youtube-automation-fleet-5-channels',
  '/services/ai-college-automation': '/blog/ai-college-admission-bot-punjab',
  '/services/crop-disease-detection-app': '/blog/crop-disease-detection-app-india',
  '/services/dairy-management-app-flutter': '/blog/dairy-management-app-flutter-guide',
  '/services/whatsapp-business-bot': '/blog/whatsapp-bot-cost-india',
  '/services/website-design-company-chandigarh': '/blog/web-developer-chandigarh-punjab',
  '/services/custom-react-developer-india': '/blog/nextjs-vs-express-vs-cleanroom-wordpress',
  '/services/indic-ai-voice-agent-developer': '/blog/ai-voice-agents-telephony-india',
  '/services/ai-automation-agency-india': '/products/intelly',
  '/services/website-design-under-5000': '/blog/website-development-cost-india',
  '/services/website-design-under-10000': '/blog/website-development-cost-india',
  '/services/3d-webgl-website-development': '/blog/neovrit-webgl-digital-twin',
  '/services/luxury-3d-spatial-website-design': '/blog/solum-minerals-3d-bio-fertilizer',
  '/services/web-developer-muktsar-punjab': '/blog/web-developer-sri-muktsar-sahib-punjab',
  '/services/offline-ai-app-development': '/blog/offline-ai-app-development-india',
  '/services/whatsapp-bot-jewelry-stores': '/blog/whatsapp-bot-jewelry-stores',
  '/services/whatsapp-bot-coaching-institutes': '/blog/whatsapp-bot-coaching-institutes',
  '/services/whatsapp-bot-clinics-hospitals': '/blog/whatsapp-bot-clinics-hospitals',
  '/services/whatsapp-bot-salons-spas': '/blog/whatsapp-bot-salons-spas',
  '/services/whatsapp-bot-real-estate': '/blog/whatsapp-bot-real-estate',
  '/services/whatsapp-bot-malls-retail': '/blog/whatsapp-bot-malls-retail',
  '/services/whatsapp-bot-gyms-fitness': '/blog/whatsapp-bot-gyms-fitness',
  '/services/whatsapp-bot-restaurants-cafes': '/blog/whatsapp-bot-restaurants-cafes',
  '/services/whatsapp-bot-travel-agencies': '/blog/whatsapp-bot-travel-agencies',
  '/services/whatsapp-bot-wedding-planners': '/blog/whatsapp-bot-wedding-planners',
  '/services/whatsapp-bot-furniture-showrooms': '/blog/whatsapp-bot-furniture-showrooms',
  '/services/whatsapp-bot-automobile-dealerships': '/blog/whatsapp-bot-automobile-dealerships',
  '/services/social-media-automation-coaching-institutes': '/blog/social-media-automation-coaching-institutes',
  '/services/social-media-automation-jewelry-brands': '/blog/social-media-automation-jewelry-brands',
  '/services/social-media-automation-real-estate': '/blog/social-media-automation-real-estate',
  '/services/website-design-jewelry-showrooms': '/blog/website-design-jewelry-showrooms',
  '/services/website-design-coaching-institutes': '/blog/website-design-coaching-institutes',
  '/services/website-design-clinic-websites': '/blog/website-design-clinic-websites',
  '/services/website-design-mall-retail': '/blog/website-design-mall-retail',
  '/services/website-design-furniture-interior': '/blog/website-design-furniture-interior',
  '/services/website-design-real-estate-builders': '/blog/website-design-real-estate-builders',
  '/services/web-developer-bathinda-punjab': '/blog/web-developer-bathinda-punjab',
  '/services/web-developer-malout-punjab': '/blog/web-developer-malout-punjab',
  '/services/web-developer-kotkapura-punjab': '/blog/web-developer-kotkapura-punjab',
  '/services/web-developer-faridkot-punjab': '/blog/web-developer-faridkot-punjab',
  '/services/web-developer-ludhiana-punjab': '/blog/web-developer-ludhiana-punjab',
  '/services/web-developer-chandigarh-punjab': '/blog/web-developer-chandigarh-punjab',
  '/services/web-developer-mohali-punjab': '/blog/web-developer-mohali-punjab',
  '/services/web-developer-jalandhar-punjab': '/blog/web-developer-jalandhar-punjab',
  '/services/web-developer-panchkula-punjab': '/blog/web-developer-panchkula-punjab',
  '/services/web-developer-abohar-punjab': '/blog/web-developer-abohar-punjab',
  '/services/web-developer-firozpur-punjab': '/blog/web-developer-firozpur-punjab',
  '/services/Marketing': '/products/fizens',
  '/services/marketing': '/products/fizens',
  '/services/reels-automation-service-india': '/products/intelly',
  '/services/facebook-page-automation-india': '/products/intelly',
  '/contact': '/products',
};

function isDeniedPath(pathname) {
  const low = pathname.toLowerCase();
  if (low.endsWith('.zip') || low.includes('/__q/')) return true;
  return DENIED_PREFIXES.some((p) => low === p || low.startsWith(p + '/'));
}

function robotsHeaderFor(pathname, contentType, statusCode) {
  if (statusCode === 404 || statusCode === 403) return 'noindex, nofollow';
  const low = pathname.toLowerCase();
  if (low.endsWith('.txt') || low === '/rss.xml' || low === '/feed.xml' || low === '/404' || low === '/404.html' || low.startsWith('/google') || low.startsWith('/docs')) return 'noindex, nofollow';
  if (low.endsWith('.xml')) return 'noindex';
  if (contentType.startsWith('text/html')) return 'index, follow, max-image-preview:large, max-snippet:-1';
  return null;
}

const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.mjs': 'application/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.xml': 'application/xml; charset=utf-8',
  '.txt': 'text/plain; charset=utf-8',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.gif': 'image/gif',
  '.svg': 'image/svg+xml',
  '.ico': 'image/x-icon',
  '.webp': 'image/webp',
  '.avif': 'image/avif',
  '.mp4': 'video/mp4',
  '.webm': 'video/webm',
  '.woff': 'font/woff',
  '.woff2': 'font/woff2',
  '.ttf': 'font/ttf',
  '.otf': 'font/otf',
  '.framercms': 'application/octet-stream',
};

function safePath(relUrlPath) {
  const normalized = path.posix.normalize(relUrlPath).replace(/^(\.\.(\/|\\|$))+/, '');
  const resolved = path.join(PUBLIC_DIR, normalized);
  if (!resolved.startsWith(PUBLIC_DIR)) return null;
  return resolved;
}

function resolveFramerFile(pathname, rawQuery) {
  if (rawQuery && !rawQuery.startsWith('range=')) {
    const digest = crypto
      .createHash('sha256')
      .update(pathname.replace(/^\/_framer/, '') + '?' + rawQuery)
      .digest('hex')
      .slice(0, 24);
    const qFile = path.join(FRAMER_Q_DIR, `${digest}.bin`);
    if (fs.existsSync(qFile) && fs.statSync(qFile).isFile()) {
      const ext = path.extname(pathname).toLowerCase();
      return { filePath: qFile, contentType: MIME_TYPES[ext] || 'application/octet-stream' };
    }
  }

  let fp = safePath(pathname);
  if (fp && fs.existsSync(fp) && fs.statSync(fp).isFile()) {
    const ext = path.extname(pathname).toLowerCase();
    return { filePath: fp, contentType: MIME_TYPES[ext] || 'application/octet-stream' };
  }

  // Cross-map /_framer/cms/... <-> /_framer/modules/... if needed
  if (pathname.startsWith('/_framer/cms/')) {
    const alt = safePath(pathname.replace('/_framer/cms/', '/_framer/modules/'));
    if (alt && fs.existsSync(alt) && fs.statSync(alt).isFile()) {
      return { filePath: alt, contentType: 'application/octet-stream' };
    }
  }
  return null;
}

function resolveHtmlRoute(pathname) {
  if (pathname === '/' || pathname === '/index.html') {
    return safePath('/index.html');
  }
  const clean = pathname.replace(/\/+$/, '');
  const candidates = [
    `${clean}.html`,
    `${clean}/index.html`,
    clean,
  ];
  for (const c of candidates) {
    const fp = safePath(c);
    if (fp && fs.existsSync(fp) && fs.statSync(fp).isFile()) {
      return fp;
    }
  }
  return null;
}

function sendFile(req, res, filePath, contentType, statusCode = 200, pathname = '') {
  const stat = fs.statSync(filePath);
  const fileSize = stat.size;
  const range = req.headers.range;

  const baseHeaders = {
    'Content-Type': contentType,
    'Accept-Ranges': 'bytes',
    'Access-Control-Allow-Origin': '*',
    'Cache-Control': 'no-cache, no-store, must-revalidate',
    'Pragma': 'no-cache',
    'Expires': '0',
  };
  const robotsVal = robotsHeaderFor(pathname || filePath, contentType, statusCode);
  if (robotsVal) baseHeaders['X-Robots-Tag'] = robotsVal;

  if (req.method === 'HEAD') {
    res.writeHead(statusCode, { ...baseHeaders, 'Content-Length': fileSize });
    return res.end();
  }

  if (range && statusCode === 200) {
    const match = /^bytes=(\d*)-(\d*)$/.exec(range);
    if (!match) {
      res.writeHead(416, { 'Content-Range': `bytes */${fileSize}` });
      return res.end();
    }
    const start = match[1] ? parseInt(match[1], 10) : 0;
    const end = match[2] ? Math.min(parseInt(match[2], 10), fileSize - 1) : fileSize - 1;
    if (start >= fileSize || end < start) {
      res.writeHead(416, { 'Content-Range': `bytes */${fileSize}` });
      return res.end();
    }
    const chunkSize = end - start + 1;
    res.writeHead(206, {
      ...baseHeaders,
      'Content-Range': `bytes ${start}-${end}/${fileSize}`,
      'Content-Length': chunkSize,
    });
    fs.createReadStream(filePath, { start, end }).pipe(res);
    return;
  }

  res.writeHead(statusCode, { ...baseHeaders, 'Content-Length': fileSize });
  fs.createReadStream(filePath).pipe(res);
}

const server = http.createServer((req, res) => {
  const qIndex = req.url.indexOf('?');
  const rawPath = qIndex === -1 ? req.url : req.url.slice(0, qIndex);
  const rawQuery = qIndex === -1 ? '' : req.url.slice(qIndex + 1);
  let pathname;
  try {
    pathname = decodeURIComponent(rawPath);
  } catch {
    res.writeHead(400);
    return res.end('Bad Request');
  }

  if (req.method === 'OPTIONS') {
    res.writeHead(204, {
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Methods': 'GET, HEAD, POST, OPTIONS',
      'Access-Control-Allow-Headers': '*',
    });
    return res.end();
  }

  // Local safe form submission endpoint -> parses lead fields & builds +91 86996 91011 WhatsApp routing URL
  if (pathname === '/api/contact' && req.method === 'POST') {
    const chunks = [];
    req.on('data', (c) => chunks.push(c));
    req.on('end', () => {
      const bodyStr = Buffer.concat(chunks).toString('utf8');
      const ctype = String(req.headers['content-type'] || '');
      const lead = {};
      if (ctype.includes('application/json')) {
        try {
          Object.assign(lead, JSON.parse(bodyStr || '{}'));
        } catch {}
      } else if (ctype.includes('application/x-www-form-urlencoded')) {
        for (const [k, v] of new URLSearchParams(bodyStr).entries()) {
          if (v && !k.startsWith('framer-')) lead[k] = v;
        }
      } else if (ctype.includes('boundary=')) {
        const boundary = ctype.split('boundary=')[1].split(';')[0].trim().replace(/^"|"$/g, '');
        for (const part of bodyStr.split('--' + boundary)) {
          const m = /name="([^"]+)"/i.exec(part);
          if (!m) continue;
          const field = m[1];
          const sep = part.indexOf('\r\n\r\n');
          if (sep === -1) continue;
          const val = part.slice(sep + 4).replace(/\r\n$/, '').trim();
          if (val && !field.startsWith('framer-') && !field.startsWith('__framer')) {
            lead[field] = val;
          }
        }
      }
      const lines = [
        'Hello Gurdharam Enterprise — New Project Inquiry:',
        lead.Name ? `• Name: ${lead.Name}` : '',
        lead.Email ? `• Email: ${lead.Email}` : '',
        lead['Scope of Works'] ? `• Service: ${lead['Scope of Works']}` : '',
        lead.Budget ? `• Budget: ${lead.Budget}` : '',
        lead['Additional notes'] ? `• Details: ${lead['Additional notes']}` : '',
      ].filter(Boolean);
      const waUrl = 'https://wa.me/918699691011?text=' + encodeURIComponent(lines.join('\n'));
      const subj = 'Project Inquiry' + (lead.Name ? ` from ${lead.Name}` : '') + (lead['Scope of Works'] ? ` — ${lead['Scope of Works']}` : '');
      const gmailUrl = 'https://mail.google.com/mail/?view=cm&fs=1&to=gurination1@gmail.com&su=' + encodeURIComponent(subj) + '&body=' + encodeURIComponent(lines.join('\n'));
      const channel = lead.channel || 'whatsapp';
      const entry = {
        ts: new Date().toISOString(),
        channel,
        routedTo: channel === 'gmail' ? 'gurination1@gmail.com' : '+91 86996 91011',
        lead,
        waUrl,
        gmailUrl,
        rawSize: bodyStr.length,
      };
      fs.mkdirSync(path.dirname(LEADS_LOG), { recursive: true });
      fs.appendFileSync(LEADS_LOG, JSON.stringify(entry) + '\n');
      console.log(`[CONTACT -> ${entry.routedTo}]`, JSON.stringify(lead));
      res.writeHead(200, {
        'Content-Type': 'application/json',
        'Access-Control-Allow-Origin': '*',
      });
      res.end(JSON.stringify({ ok: true, local: true, channel, routedTo: entry.routedTo, waUrl, gmailUrl, lead }));
    });
    return;
  }

  // Block private repo/scratch directories and archives BEFORE trailing-slash redirect
  if (isDeniedPath(pathname)) {
    res.writeHead(403, {
      'Content-Type': 'text/plain; charset=utf-8',
      'X-Robots-Tag': 'noindex, nofollow',
    });
    return res.end('Forbidden');
  }

  // Preserve Framer's trailing-slash-free route semantics so relative ./ links resolve identically
  if (pathname.length > 1 && pathname.endsWith('/') && !pathname.startsWith('/_')) {
    res.writeHead(301, { Location: pathname.slice(0, -1) + (rawQuery ? `?${rawQuery}` : '') });
    return res.end();
  }

  // Legacy gurdharam.com 301 redirects -> canonical /blog/* slugs
  if (REDIRECTS_301[pathname]) {
    res.writeHead(301, { Location: REDIRECTS_301[pathname] + (rawQuery ? `?${rawQuery}` : '') });
    return res.end();
  }

  // Framer CDN mirror (+ ?range= multi-byte-slice protocol for .framercms)
  if (pathname.startsWith('/_framer/')) {
    const resolved = resolveFramerFile(pathname, rawQuery);
    if (!resolved) {
      res.writeHead(404, { 'Content-Type': 'text/plain' });
      return res.end('Not found');
    }

    if (pathname.endsWith('.framercms') && rawQuery) {
      const params = new URLSearchParams(rawQuery);
      const rangeParam = params.get('range');
      if (rangeParam) {
        const fileBuf = fs.readFileSync(resolved.filePath);
        const parts = rangeParam.split(',').map((seg) => {
          const [s, e] = seg.split('-').map((n) => parseInt(n, 10));
          return fileBuf.subarray(s, e + 1);
        });
        const combined = Buffer.concat(parts);
        res.writeHead(200, {
          'Content-Type': 'application/octet-stream',
          'Content-Length': combined.length,
          'Access-Control-Allow-Origin': '*',
          'Cache-Control': 'public, max-age=3600',
        });
        if (req.method === 'HEAD') return res.end();
        return res.end(combined);
      }
    }

    return sendFile(req, res, resolved.filePath, resolved.contentType, 200, pathname);
  }

  // Mux video mirror
  if (pathname.startsWith('/_mux/')) {
    const fp = safePath(pathname);
    if (fp && fs.existsSync(fp) && fs.statSync(fp).isFile()) {
      const ext = path.extname(fp).toLowerCase();
      return sendFile(req, res, fp, MIME_TYPES[ext] || 'video/mp4', 200, pathname);
    }
    res.writeHead(404, { 'Content-Type': 'text/plain', 'X-Robots-Tag': 'noindex, nofollow' });
    return res.end('Video not found');
  }

  // Direct static files (sitemap.xml, robots.txt, etc.)
  const direct = safePath(pathname);
  if (direct && fs.existsSync(direct) && fs.statSync(direct).isFile()) {
    const ext = path.extname(direct).toLowerCase();
    return sendFile(req, res, direct, MIME_TYPES[ext] || 'application/octet-stream', 200, pathname);
  }

  // Clean HTML pages
  const htmlPath = resolveHtmlRoute(pathname);
  if (htmlPath) {
    return sendFile(req, res, htmlPath, 'text/html; charset=utf-8', 200, pathname);
  }

  if (pathname === '/favicon.ico') {
    res.writeHead(204);
    return res.end();
  }

  // 404 fallback
  const notFound = safePath('/404.html');
  if (notFound && fs.existsSync(notFound)) {
    return sendFile(req, res, notFound, 'text/html; charset=utf-8', 404, pathname);
  }
  res.writeHead(404, { 'Content-Type': 'text/plain', 'X-Robots-Tag': 'noindex, nofollow' });
  res.end('404 Not Found');
});

server.listen(PORT, HOST, () => {
  console.log(`Gurdharam Enterprise local server running at http://localhost:${PORT}/`);
});
