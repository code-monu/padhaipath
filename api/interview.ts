import { handleInterviewRequest } from '../lib/geminiServer.ts';

interface VercelRequest {
  method?: string;
  body?: Record<string, unknown>;
}

interface VercelResponse {
  status: (code: number) => VercelResponse;
  json: (body: unknown) => void;
}

export default async function handler(req: VercelRequest, res: VercelResponse) {
  if (req.method && req.method !== 'POST') {
    res.status(405).json({ error: 'Method not allowed.' });
    return;
  }

  try {
    const result = await handleInterviewRequest(
      (req.body || {}) as Parameters<typeof handleInterviewRequest>[0]
    );
    res.status(result.status).json(result.payload);
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : 'Failed to process AI interview turn.';
    res.status(500).json({ error: message });
  }
}
