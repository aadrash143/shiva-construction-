import express from 'express';
import fs from 'fs/promises';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;
const IS_PROD =
  process.env.NODE_ENV === 'production' ||
  Boolean(process.env.K_SERVICE) ||
  process.env.npm_lifecycle_event === 'start';
const DATA_DIR = path.resolve(__dirname, 'data');
const INQUIRIES_FILE = path.join(DATA_DIR, 'inquiries.json');

interface InquiryRecord {
  referenceId: string;
  name: string;
  company: string;
  email: string;
  phone: string;
  service: string;
  location: string;
  message: string;
  submittedAt: string;
}

async function saveInquiry(record: InquiryRecord): Promise<void> {
  await fs.mkdir(DATA_DIR, { recursive: true });
  let existing: InquiryRecord[] = [];
  try {
    const raw = await fs.readFile(INQUIRIES_FILE, 'utf8');
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed)) {
      existing = parsed;
    }
  } catch {
    existing = [];
  }
  existing.unshift(record);
  await fs.writeFile(INQUIRIES_FILE, JSON.stringify(existing.slice(0, 500), null, 2), 'utf8');
}

async function startServer() {
  const app = express();
  app.use(express.json({ limit: '64kb' }));

  app.get('/api/health', (_req, res) => {
    res.json({ ok: true });
  });

  app.post('/api/inquiries', async (req, res) => {
    const body = req.body ?? {};
    const name = typeof body.name === 'string' ? body.name.trim() : '';
    const company = typeof body.company === 'string' ? body.company.trim() : '';
    const email = typeof body.email === 'string' ? body.email.trim() : '';
    const phone = typeof body.phone === 'string' ? body.phone.trim() : '';
    const service = typeof body.service === 'string' ? body.service.trim() : '';
    const location = typeof body.location === 'string' ? body.location.trim() : '';
    const message = typeof body.message === 'string' ? body.message.trim() : '';

    if (!name || !email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      res.status(400).json({ ok: false, error: 'Valid name and email are required.' });
      return;
    }

    const digitsOnly = phone.replace(/\D/g, '');
    if (!digitsOnly || digitsOnly.length < 7) {
      res.status(400).json({ ok: false, error: 'A valid phone number is required.' });
      return;
    }

    if (!message || message.length < 3) {
      res.status(400).json({ ok: false, error: 'Please include brief project details.' });
      return;
    }

    const now = new Date();
    const dateStamp = now.toISOString().slice(0, 10).replace(/-/g, '');
    const suffix = Math.floor(1000 + Math.random() * 9000);
    const referenceId = `SCC-${dateStamp}-${suffix}`;

    const record: InquiryRecord = {
      referenceId,
      name,
      company,
      email,
      phone,
      service: service || 'General Industrial Inquiry',
      location,
      message,
      submittedAt: now.toISOString(),
    };

    try {
      await saveInquiry(record);
      res.status(201).json({
        ok: true,
        referenceId: record.referenceId,
        submittedAt: record.submittedAt,
      });
    } catch {
      res.status(500).json({ ok: false, error: 'Unable to store inquiry at this moment.' });
    }
  });

  if (!IS_PROD) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distDir, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server listening on http://0.0.0.0:${PORT}`);
  });
}

startServer();
