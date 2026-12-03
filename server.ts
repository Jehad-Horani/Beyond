import crypto from 'node:crypto';
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import express from 'express';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;
const DATA_DIR = path.resolve(__dirname, 'data');
const SUBMISSIONS_FILE = path.join(DATA_DIR, 'submissions.json');

interface SubmissionStore {
  memberships: Array<Record<string, unknown>>;
  eventRegistrations: Array<Record<string, unknown>>;
  partnerships: Array<Record<string, unknown>>;
  contacts: Array<Record<string, unknown>>;
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE_REGEX = /^[+\d\s\-()]{7,20}$/;

function cleanText(value: unknown, maxLength = 500): string {
  if (typeof value !== 'string') return '';
  return value.trim().slice(0, maxLength);
}

async function readStore(): Promise<SubmissionStore> {
  try {
    const raw = await fs.readFile(SUBMISSIONS_FILE, 'utf-8');
    const parsed = JSON.parse(raw) as Partial<SubmissionStore>;
    return {
      memberships: Array.isArray(parsed.memberships) ? parsed.memberships : [],
      eventRegistrations: Array.isArray(parsed.eventRegistrations) ? parsed.eventRegistrations : [],
      partnerships: Array.isArray(parsed.partnerships) ? parsed.partnerships : [],
      contacts: Array.isArray(parsed.contacts) ? parsed.contacts : [],
    };
  } catch {
    return {
      memberships: [],
      eventRegistrations: [],
      partnerships: [],
      contacts: [],
    };
  }
}

async function appendSubmission(
  bucket: keyof SubmissionStore,
  record: Record<string, unknown>,
): Promise<string> {
  await fs.mkdir(DATA_DIR, { recursive: true });
  const store = await readStore();
  const referenceId = `BYD-${crypto.randomBytes(3).toString('hex').toUpperCase()}`;
  store[bucket].push({
    referenceId,
    submittedAt: new Date().toISOString(),
    ...record,
  });
  await fs.writeFile(SUBMISSIONS_FILE, JSON.stringify(store, null, 2), 'utf-8');
  return referenceId;
}

async function startServer() {
  const app = express();

  app.use(express.json({ limit: '100kb' }));

  app.get('/api/health', (_req, res) => {
    res.json({ status: 'ok', service: 'beyond-community' });
  });

  // 1. Community Membership Registration
  app.post('/api/join', async (req, res) => {
    try {
      const body = req.body ?? {};
      const fullName = cleanText(body.fullName, 120);
      const email = cleanText(body.email, 160).toLowerCase();
      const phone = cleanText(body.phone, 30);
      const ageNum = Number(body.age);
      const city = cleanText(body.city, 80);
      const institution = cleanText(body.institution, 160);
      const currentStatus = cleanText(body.currentStatus, 60);
      const interests = Array.isArray(body.interests)
        ? body.interests.map((item: unknown) => cleanText(item, 60)).filter(Boolean)
        : [];
      const motivation = cleanText(body.motivation, 1000);
      const consent = Boolean(body.consent);

      const errors: Record<string, string> = {};
      if (fullName.length < 2) errors.fullName = 'Please enter your full name.';
      if (!EMAIL_REGEX.test(email)) errors.email = 'Please enter a valid email address.';
      if (!PHONE_REGEX.test(phone)) errors.phone = 'Please enter a valid phone number.';
      if (!Number.isInteger(ageNum) || ageNum < 15 || ageNum > 65) {
        errors.age = 'Please enter a valid age (15–65).';
      }
      if (!city) errors.city = 'Please select or enter your city / governorate.';
      if (!institution) errors.institution = 'Please enter your university or institution.';
      if (!currentStatus) errors.currentStatus = 'Please select your current status.';
      if (interests.length === 0) errors.interests = 'Please select at least one area of interest.';
      if (!consent) errors.consent = 'Please confirm privacy consent to submit your application.';

      if (Object.keys(errors).length > 0) {
        res.status(400).json({ ok: false, message: 'Please review the highlighted fields.', errors });
        return;
      }

      const referenceId = await appendSubmission('memberships', {
        fullName,
        email,
        phone,
        age: ageNum,
        city,
        institution,
        currentStatus,
        interests,
        motivation,
        consent,
      });

      res.status(201).json({
        ok: true,
        referenceId,
        message: 'Your membership application has been received by Beyond Community.',
      });
    } catch (error) {
      console.error('Membership submission failed:', error);
      res.status(500).json({
        ok: false,
        message: 'We could not record your application right now. Please try again or email beyondcommunity24@gmail.com.',
      });
    }
  });

  // 2. Event Registration / Interest Notification
  app.post('/api/events/register', async (req, res) => {
    try {
      const body = req.body ?? {};
      const fullName = cleanText(body.fullName, 120);
      const email = cleanText(body.email, 160).toLowerCase();
      const phone = cleanText(body.phone, 30);
      const ageNum = Number(body.age);
      const organization = cleanText(body.organization, 160);
      const selectedEvent = cleanText(body.selectedEvent, 160);
      const notes = cleanText(body.notes, 800);
      const consent = Boolean(body.consent);

      const errors: Record<string, string> = {};
      if (fullName.length < 2) errors.fullName = 'Please enter your full name.';
      if (!EMAIL_REGEX.test(email)) errors.email = 'Please enter a valid email address.';
      if (!PHONE_REGEX.test(phone)) errors.phone = 'Please enter a valid phone number.';
      if (!Number.isInteger(ageNum) || ageNum < 15 || ageNum > 65) {
        errors.age = 'Please enter a valid age (15–65).';
      }
      if (!organization) errors.organization = 'Please enter your university or organization.';
      if (!selectedEvent) errors.selectedEvent = 'Please choose an event or activity track.';
      if (!consent) errors.consent = 'Please confirm consent before submitting.';

      if (Object.keys(errors).length > 0) {
        res.status(400).json({ ok: false, message: 'Please review the highlighted fields.', errors });
        return;
      }

      const referenceId = await appendSubmission('eventRegistrations', {
        fullName,
        email,
        phone,
        age: ageNum,
        organization,
        selectedEvent,
        notes,
        consent,
      });

      res.status(201).json({
        ok: true,
        referenceId,
        message: 'Your registration request has been saved. Our team will follow up with session details.',
      });
    } catch (error) {
      console.error('Event registration failed:', error);
      res.status(500).json({
        ok: false,
        message: 'Unable to save your registration right now. Please try again later.',
      });
    }
  });

  // 3. Partnership & Sponsorship Inquiry
  app.post('/api/partners', async (req, res) => {
    try {
      const body = req.body ?? {};
      const organizationName = cleanText(body.organizationName, 160);
      const contactPerson = cleanText(body.contactPerson, 120);
      const businessEmail = cleanText(body.businessEmail, 160).toLowerCase();
      const phone = cleanText(body.phone, 30);
      const partnershipType = cleanText(body.partnershipType, 100);
      const message = cleanText(body.message, 2000);

      const errors: Record<string, string> = {};
      if (organizationName.length < 2) errors.organizationName = 'Please enter your organization name.';
      if (contactPerson.length < 2) errors.contactPerson = 'Please enter the contact person name.';
      if (!EMAIL_REGEX.test(businessEmail)) errors.businessEmail = 'Please enter a valid business email.';
      if (!PHONE_REGEX.test(phone)) errors.phone = 'Please enter a valid phone number.';
      if (!partnershipType) errors.partnershipType = 'Please select a partnership type.';
      if (message.length < 15) errors.message = 'Please share a brief overview of your collaboration idea (at least 15 characters).';

      if (Object.keys(errors).length > 0) {
        res.status(400).json({ ok: false, message: 'Please review the highlighted fields.', errors });
        return;
      }

      const referenceId = await appendSubmission('partnerships', {
        organizationName,
        contactPerson,
        businessEmail,
        phone,
        partnershipType,
        message,
      });

      res.status(201).json({
        ok: true,
        referenceId,
        message: 'Thank you. Your partnership inquiry has been logged for our partnerships team.',
      });
    } catch (error) {
      console.error('Partnership submission failed:', error);
      res.status(500).json({
        ok: false,
        message: 'Unable to submit your partnership inquiry right now. Please email beyondcommunity24@gmail.com.',
      });
    }
  });

  // 4. General Contact Message
  app.post('/api/contact', async (req, res) => {
    try {
      const body = req.body ?? {};
      const name = cleanText(body.name, 120);
      const email = cleanText(body.email, 160).toLowerCase();
      const subject = cleanText(body.subject, 160);
      const message = cleanText(body.message, 2000);

      const errors: Record<string, string> = {};
      if (name.length < 2) errors.name = 'Please enter your name.';
      if (!EMAIL_REGEX.test(email)) errors.email = 'Please enter a valid email address.';
      if (subject.length < 3) errors.subject = 'Please enter a subject.';
      if (message.length < 10) errors.message = 'Please write a message (at least 10 characters).';

      if (Object.keys(errors).length > 0) {
        res.status(400).json({ ok: false, message: 'Please review the highlighted fields.', errors });
        return;
      }

      const referenceId = await appendSubmission('contacts', {
        name,
        email,
        subject,
        message,
      });

      res.status(201).json({
        ok: true,
        referenceId,
        message: 'Your message has been delivered to the Beyond Community team.',
      });
    } catch (error) {
      console.error('Contact submission failed:', error);
      res.status(500).json({
        ok: false,
        message: 'Unable to send your message right now. Please email beyondcommunity24@gmail.com directly.',
      });
    }
  });

  if (process.env.NODE_ENV !== 'production') {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(__dirname, 'dist');
    app.use(express.static(distPath));
    app.get('/{*splat}', (_req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Beyond Community server listening on http://0.0.0.0:${PORT}`);
  });
}

startServer();
