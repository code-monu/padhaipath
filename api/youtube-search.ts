import { searchYouTubeVideos } from '../lib/youtubeSearch.ts';

interface VercelRequest {
  method?: string;
  query?: Record<string, string | string[] | undefined>;
}

interface VercelResponse {
  setHeader: (name: string, value: string) => void;
  status: (code: number) => VercelResponse;
  json: (body: unknown) => void;
}

export default async function handler(req: VercelRequest, res: VercelResponse) {
  if (req.method && req.method !== 'GET') {
    res.status(405).json({ error: 'Method not allowed.' });
    return;
  }

  const rawQ = req.query?.q;
  const query = Array.isArray(rawQ) ? rawQ[0]?.trim() || '' : (rawQ || '').trim();

  if (!query) {
    res.status(400).json({ error: 'Search query is required.' });
    return;
  }

  const apiKey = process.env.YOUTUBE_API_KEY || process.env.GEMINI_API_KEY || '';
  const results = await searchYouTubeVideos(query, apiKey);

  if (results.length > 0) {
    res.setHeader('Cache-Control', 's-maxage=3600, stale-while-revalidate=86400');
    res.status(200).json({ results });
    return;
  }

  res.status(502).json({
    error: 'Could not fetch live YouTube results right now. Try pasting a YouTube video or playlist link directly.',
  });
}
