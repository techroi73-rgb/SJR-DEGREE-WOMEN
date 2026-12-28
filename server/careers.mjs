import { randomUUID, timingSafeEqual } from 'node:crypto';
import { mkdir, readdir, readFile, rename, rm, writeFile } from 'node:fs/promises';
import { extname } from 'node:path';
import express from 'express';
import { careerApplicationSchema } from '../src/lib/careerApplication.mjs';

const applicationsDir = new URL('../.data/career-applications/', import.meta.url);
const UUID_RE = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

const safeExt = (filename, fallback) => {
  const ext = extname(filename).toLowerCase();
  return /^[.][a-z0-9]{2,5}$/.test(ext) ? ext : fallback;
};

const isAdminAuthorized = request => {
  const expected = process.env.CAREERS_ADMIN_TOKEN?.trim();
  if (!expected) return false;
  const authHeader = request.headers.authorization || '';
  const bearer = authHeader.startsWith('Bearer ') ? authHeader.slice(7).trim() : '';
  const token = bearer || String(request.headers['x-admin-token'] || '').trim();
  if (!token || token.length !== expected.length) return false;
  return timingSafeEqual(Buffer.from(token), Buffer.from(expected));
};

export const careersApp = express();
careersApp.disable('x-powered-by');

careersApp.use((_request, response, next) => {
  response.set('Cache-Control', 'no-store');
  next();
});

careersApp.post('/', express.json({ limit: '10mb' }), async (request, response) => {
  if (!request.is('application/json')) {
    return response.status(415).json({ error: 'Submit the application as JSON.' });
  }

  const parsed = careerApplicationSchema.safeParse(request.body);
  if (!parsed.success) {
    const firstIssue = parsed.error.issues?.[0]?.message;
    return response.status(400).json({ error: firstIssue || 'Please check your application details and try again.' });
  }

  const data = parsed.data;
  const reference = randomUUID();
  const folderUrl = new URL(`${reference}/`, applicationsDir);
  const pendingJson = new URL('application.pending', folderUrl);
  const savedJson = new URL('application.json', folderUrl);

  try {
    await mkdir(folderUrl, { recursive: true, mode: 0o700 });

    const resumeExt = safeExt(data.resume.name, '.pdf');
    const resumeFile = `resume${resumeExt}`;
    const resumeBuffer = Buffer.from(data.resume.dataBase64, 'base64');
    await writeFile(new URL(resumeFile, folderUrl), resumeBuffer, { flag: 'wx', mode: 0o600, flush: true });

    let photoMeta = null;
    if (data.photograph) {
      const photoExt = safeExt(data.photograph.name, '.jpg');
      const photoFile = `photo${photoExt}`;
      const photoBuffer = Buffer.from(data.photograph.dataBase64, 'base64');
      await writeFile(new URL(photoFile, folderUrl), photoBuffer, { flag: 'wx', mode: 0o600, flush: true });
      photoMeta = {
        originalName: data.photograph.name,
        mimeType: data.photograph.mimeType,
        size: photoBuffer.length,
        storedFile: photoFile,
      };
    }

    const { resume: _r, photograph: _p, ...candidateFields } = data;
    const record = {
      reference,
      receivedAt: new Date().toISOString(),
      ...candidateFields,
      resume: {
        originalName: data.resume.name,
        mimeType: data.resume.mimeType,
        size: resumeBuffer.length,
        storedFile: resumeFile,
      },
      ...(photoMeta ? { photograph: photoMeta } : {}),
    };

    await writeFile(pendingJson, `${JSON.stringify(record, null, 2)}\n`, { flag: 'wx', mode: 0o600, flush: true });
    await rename(pendingJson, savedJson);
  } catch (error) {
    await rm(folderUrl, { recursive: true, force: true }).catch(() => {});
    console.error('Unable to save career application:', error.code ?? 'unknown error');
    return response.status(503).json({ error: 'The recruitment inbox is temporarily unavailable.' });
  }

  return response.status(201).json({ reference });
});

careersApp.get('/', async (request, response) => {
  if (!isAdminAuthorized(request)) {
    return response.status(403).json({ error: 'Administrator authorization required.' });
  }

  try {
    const entries = await readdir(applicationsDir, { withFileTypes: true }).catch(() => []);
    const applications = [];
    for (const entry of entries) {
      if (!entry.isDirectory() || !UUID_RE.test(entry.name)) continue;
      try {
        const raw = await readFile(new URL(`${entry.name}/application.json`, applicationsDir), 'utf8');
        applications.push(JSON.parse(raw));
      } catch {
        // Ignore incomplete/pending entries
      }
    }
    applications.sort((a, b) => String(b.receivedAt).localeCompare(String(a.receivedAt)));
    return response.status(200).json({ count: applications.length, applications });
  } catch {
    return response.status(500).json({ error: 'Unable to read submitted applications.' });
  }
});

careersApp.get('/:reference/:file', async (request, response) => {
  if (!isAdminAuthorized(request)) {
    return response.status(403).json({ error: 'Administrator authorization required.' });
  }
  const { reference, file } = request.params;
  if (!UUID_RE.test(reference) || !/^(resume|photo)\.[a-z0-9]{2,5}$/.test(file)) {
    return response.status(400).json({ error: 'Invalid application file reference.' });
  }
  try {
    const bytes = await readFile(new URL(`${reference}/${file}`, applicationsDir));
    response.set('Content-Disposition', `attachment; filename="${reference}-${file}"`);
    return response.status(200).send(bytes);
  } catch {
    return response.status(404).json({ error: 'File not found.' });
  }
});

careersApp.all('/', (_request, response) => {
  response.set('Allow', 'GET, POST').status(405).json({ error: 'Use POST to submit an application.' });
});

careersApp.use((error, _request, response, next) => {
  if (response.headersSent) return next(error);
  if (error.status === 413) return response.status(413).json({ error: 'Uploaded files exceed the maximum allowed size.' });
  if (error.status >= 400 && error.status < 500) return response.status(400).json({ error: 'Invalid application request.' });
  return response.status(500).json({ error: 'The application could not be processed.' });
});
