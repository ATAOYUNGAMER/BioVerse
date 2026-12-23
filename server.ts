import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import dotenv from 'dotenv';
import { createServer as createViteServer } from 'vite';
import { buildBiyoAiSystemInstruction } from './src/utils/biyoAi.ts';
import { lookupGbif, lookupNcbi } from './src/utils/taxonomyLookup.ts';
import { handleBiyoAiRequest } from './src/utils/biyoAiServer.ts';
import { createTranslationService } from './src/utils/translateServer.ts';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = Number(process.env.PORT) || 3000;

app.use(express.json({ limit: '2mb' }));

// Persistent disk-backed translation cache per language (shared with Vercel functions)
const I18N_CACHE_DIR = path.resolve(__dirname, 'data', 'i18n-cache');
const translateService = createTranslationService({ cacheDir: I18N_CACHE_DIR });

// Health check
app.get('/api/health', (_req, res) => {
  res.json({
    ok: true,
    aiTranslationAvailable: Boolean(process.env.GEMINI_API_KEY),
    biyoAiAvailable: Boolean(process.env.GEMINI_API_KEY),
  });
});

// Return full cached translation map for a language (instant hydration on language switch)
// Return full cached translation map for a language (instant hydration on language switch)
app.get('/api/translations/:lang', (req, res) => {
  const result = translateService.handleTranslations(String(req.params.lang || ''));
  return res.status(result.status).json(result.body);
});

// Return cached entry counts across all persisted languages
app.get('/api/translations-stats', (_req, res) => {
  const result = translateService.handleStats();
  return res.status(result.status).json(result.body);
});

// Server-side scientific translation endpoint with persistent disk + memory caching
app.post('/api/translate', async (req, res) => {
  const result = await translateService.handleTranslate(req.body);
  return res.status(result.status).json(result.body);
});

// Biyo AI: biyoloji, fizik, kimya, temel matematik ve Bioverse site rehberi asistanı
app.post('/api/biyo-ai', async (req, res) => {
  const result = await handleBiyoAiRequest(req.body, buildBiyoAiSystemInstruction);
  if (result.status === 503 && (result.body as { error?: string }).error === 'quota') {
    translateService.markGeminiDepleted();
  }
  res.status(result.status).json(result.body);
});
// Taksonomi doğrulama (GBIF & NCBI) ortak mantığı Vercel API fonksiyonlarıyla paylaşılır.
app.get('/api/taxonomy/gbif', async (req, res) => {
  const result = await lookupGbif(typeof req.query.q === 'string' ? req.query.q : '');
  res.status(result.status).json(result.body);
});

app.get('/api/taxonomy/ncbi', async (req, res) => {
  const result = await lookupNcbi(typeof req.query.q === 'string' ? req.query.q : '');
  res.status(result.status).json(result.body);
});

async function startServer() {
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(__dirname, 'dist');
    app.use(express.static(distPath));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, process.env.HOST || '127.0.0.1', () => {
    console.log(`BIOVERSE server listening on http://localhost:${PORT}`);
  });
}

startServer();
