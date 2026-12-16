import 'dotenv/config';
import http from 'http';
import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import { searchYouTubeVideos } from './lib/youtubeSearch.ts';
import {
  handleDoubtRequest,
  handleInterviewRequest,
  handleNotesRequest,
} from './lib/geminiServer.ts';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
app.use(express.json({ limit: '1mb' }));

app.post('/api/doubt', async (req, res) => {
  try {
    const result = await handleDoubtRequest(req.body || {});
    res.status(result.status).json(result.payload);
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : 'Failed to resolve doubt.';
    console.error('Gemini /api/doubt error:', message);
    res.status(500).json({ error: message });
  }
});

app.post('/api/interview', async (req, res) => {
  try {
    const result = await handleInterviewRequest(req.body || {});
    res.status(result.status).json(result.payload);
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : 'Failed to process AI interview turn.';
    console.error('Gemini /api/interview error:', message);
    res.status(500).json({ error: message });
  }
});

app.post('/api/notes', async (req, res) => {
  try {
    const result = await handleNotesRequest(req.body || {});
    res.status(result.status).json(result.payload);
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : 'Failed to generate AI notes.';
    console.error('Gemini /api/notes error:', message);
    res.status(500).json({ error: message });
  }
});

app.get('/api/youtube-search', async (req, res) => {
  const query = typeof req.query.q === 'string' ? req.query.q.trim() : '';
  if (!query) {
    res.status(400).json({ error: 'Search query is required.' });
    return;
  }

  const apiKey = process.env.YOUTUBE_API_KEY || process.env.GEMINI_API_KEY || '';
  const results = await searchYouTubeVideos(query, apiKey);

  if (results.length > 0) {
    res.json({ results });
    return;
  }

  res.status(502).json({
    error: 'Could not fetch live YouTube results right now. Try pasting a YouTube video or playlist link directly.',
  });
});

async function startServer() {
  const PORT = Number(process.env.PORT) || 3000;
  const httpServer = http.createServer(app);

  if (process.env.NODE_ENV !== 'production') {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: {
        middlewareMode: true,
        hmr: false,
        allowedHosts: true,
        ws: {
          server: httpServer,
        },
      },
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

  httpServer.listen(PORT, '0.0.0.0', () => {
    console.log(`PadhaiPath server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
