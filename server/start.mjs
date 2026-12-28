import { existsSync } from 'node:fs';
import { extname } from 'node:path';
import { fileURLToPath } from 'node:url';
import express from 'express';
import { isHostAllowed, readServerConfig } from './config.mjs';
import { contactApp } from './contact.mjs';
import { careersApp } from './careers.mjs';
import { chatApp } from './chat.mjs';

const { host, port, allowedHosts } = readServerConfig();
const dist = fileURLToPath(new URL('../dist/', import.meta.url));
const indexHtml = new URL('../dist/index.html', import.meta.url);

if (!existsSync(indexHtml)) {
  try {
    const { build } = await import('vite');
    console.log('dist/index.html not found; running Vite production build...');
    await build({ root: fileURLToPath(new URL('..', import.meta.url)) });
  } catch (buildError) {
    console.warn(
      'Unable to auto-build dist/index.html:',
      buildError instanceof Error ? buildError.message : String(buildError)
    );
  }
}

const hasDist = existsSync(indexHtml);

const app = express();
app.disable('x-powered-by');
app.use((request, response, next) => {
  const reqHost = request.headers['x-forwarded-host'] || request.headers.host || request.hostname || '';
  const primaryHost = String(reqHost).split(',')[0].trim();
  if (!isHostAllowed(primaryHost, allowedHosts)) {
    return response.status(403).type('text').send('Host is not allowed. Configure ALLOWED_HOSTS in .env.');
  }
  next();
});

app.use('/api/contact', contactApp);
app.use('/api/careers', careersApp);
app.use('/api/chat', chatApp);
if (hasDist) {
  app.use(express.static(dist, { index: false, redirect: false }));
}
app.get(/.*/, (request, response, next) => {
  if (extname(request.path) || request.path.split('/').some(segment => segment.startsWith('.')) || !request.accepts('html')) return next();
  if (!hasDist) {
    return response
      .status(503)
      .type('html')
      .send('<!doctype html><html><body><h1>Build Required</h1><p>Run <code>npm run build</code> to generate dist/index.html.</p></body></html>');
  }
  response.set('Cache-Control', 'no-cache').sendFile('index.html', { root: dist });
});

const server = app.listen(port, host);
server.on('listening', () => console.log(`Site listening on http://${host.includes(':') ? `[${host}]` : host}:${port}`));
server.on('error', error => {
  console.error(error.message);
  process.exitCode = 1;
});
