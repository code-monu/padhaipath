export interface YouTubeSearchCard {
  videoId: string;
  title: string;
  channel: string;
  duration: string;
  thumbnail: string;
}

function decodeHtmlEntities(input: string): string {
  return input
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;|&#x27;|&apos;/g, "'");
}

function formatSecondsDuration(seconds: number | undefined): string {
  if (!seconds || seconds <= 0) return 'Video';
  const hrs = Math.floor(seconds / 3600);
  const mins = Math.floor((seconds % 3600) / 60);
  const secs = seconds % 60;
  if (hrs > 0) {
    return `${hrs}:${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
  }
  return `${mins}:${String(secs).padStart(2, '0')}`;
}

function parseIsoDuration(iso: string | undefined): string {
  if (!iso) return 'Video';
  const match = iso.match(/^PT(?:(\d+)H)?(?:(\d+)M)?(?:(\d+)S)?$/i);
  if (!match) return 'Video';
  const hrs = Number(match[1] || 0);
  const mins = Number(match[2] || 0);
  const secs = Number(match[3] || 0);
  const totalSeconds = hrs * 3600 + mins * 60 + secs;
  return formatSecondsDuration(totalSeconds);
}

export async function searchViaYouTubeDataApi(
  query: string,
  apiKey: string
): Promise<YouTubeSearchCard[]> {
  const key = apiKey.trim();
  if (!key) return [];

  const searchUrl = new URL('https://www.googleapis.com/youtube/v3/search');
  searchUrl.searchParams.set('part', 'snippet');
  searchUrl.searchParams.set('type', 'video');
  searchUrl.searchParams.set('videoEmbeddable', 'true');
  searchUrl.searchParams.set('maxResults', '8');
  searchUrl.searchParams.set('q', query);
  searchUrl.searchParams.set('key', key);

  const res = await fetch(searchUrl.toString(), {
    signal: AbortSignal.timeout(6000),
  });
  if (!res.ok) return [];

  const data = (await res.json()) as {
    items?: {
      id?: { videoId?: string };
      snippet?: {
        title?: string;
        channelTitle?: string;
        thumbnails?: {
          high?: { url?: string };
          medium?: { url?: string };
          default?: { url?: string };
        };
      };
    }[];
  };

  const items = Array.isArray(data.items) ? data.items : [];
  const videoIds = items
    .map((item) => item.id?.videoId)
    .filter((id): id is string => Boolean(id));

  if (videoIds.length === 0) return [];

  const durationById = new Map<string, string>();
  try {
    const detailsUrl = new URL('https://www.googleapis.com/youtube/v3/videos');
    detailsUrl.searchParams.set('part', 'contentDetails');
    detailsUrl.searchParams.set('id', videoIds.join(','));
    detailsUrl.searchParams.set('key', key);

    const detailsRes = await fetch(detailsUrl.toString(), {
      signal: AbortSignal.timeout(4000),
    });
    if (detailsRes.ok) {
      const detailsData = (await detailsRes.json()) as {
        items?: {
          id?: string;
          contentDetails?: { duration?: string };
        }[];
      };
      for (const v of detailsData.items || []) {
        if (v.id) {
          durationById.set(v.id, parseIsoDuration(v.contentDetails?.duration));
        }
      }
    }
  } catch {
    // Duration enrichment is optional
  }

  const results: YouTubeSearchCard[] = [];
  for (const item of items) {
    const videoId = item.id?.videoId;
    if (!videoId) continue;
    const snippet = item.snippet;
    const thumbnail =
      snippet?.thumbnails?.high?.url ||
      snippet?.thumbnails?.medium?.url ||
      snippet?.thumbnails?.default?.url ||
      `https://i.ytimg.com/vi/${videoId}/hqdefault.jpg`;

    results.push({
      videoId,
      title: decodeHtmlEntities(snippet?.title || 'YouTube Lesson'),
      channel: decodeHtmlEntities(snippet?.channelTitle || 'YouTube Educator'),
      duration: durationById.get(videoId) || 'Video',
      thumbnail,
    });
  }

  return results;
}

async function searchViaPiped(baseUrl: string, query: string): Promise<YouTubeSearchCard[]> {
  const res = await fetch(
    `${baseUrl}/search?q=${encodeURIComponent(query)}&filter=videos`,
    { signal: AbortSignal.timeout(4500) }
  );
  if (!res.ok) return [];
  const data = (await res.json()) as {
    items?: {
      url?: string;
      title?: string;
      uploaderName?: string;
      duration?: number;
      thumbnail?: string;
    }[];
  };
  const items = Array.isArray(data.items) ? data.items : [];
  const results: YouTubeSearchCard[] = [];
  for (const item of items) {
    const match = (item.url || '').match(/v=([a-zA-Z0-9_-]{11})/);
    if (!match) continue;
    const videoId = match[1];
    results.push({
      videoId,
      title: item.title || 'YouTube Lesson',
      channel: item.uploaderName || 'YouTube Educator',
      duration: formatSecondsDuration(item.duration),
      thumbnail: item.thumbnail || `https://i.ytimg.com/vi/${videoId}/hqdefault.jpg`,
    });
    if (results.length >= 8) break;
  }
  return results;
}

async function searchViaInvidious(baseUrl: string, query: string): Promise<YouTubeSearchCard[]> {
  const res = await fetch(
    `${baseUrl}/api/v1/search?q=${encodeURIComponent(query)}&type=video`,
    { signal: AbortSignal.timeout(4500) }
  );
  if (!res.ok) return [];
  const data = (await res.json()) as {
    videoId?: string;
    title?: string;
    author?: string;
    lengthSeconds?: number;
    videoThumbnails?: { url?: string }[];
  }[];
  if (!Array.isArray(data)) return [];
  const results: YouTubeSearchCard[] = [];
  for (const item of data) {
    if (!item.videoId) continue;
    results.push({
      videoId: item.videoId,
      title: item.title || 'YouTube Lesson',
      channel: item.author || 'YouTube Educator',
      duration: formatSecondsDuration(item.lengthSeconds),
      thumbnail:
        item.videoThumbnails?.[0]?.url || `https://i.ytimg.com/vi/${item.videoId}/hqdefault.jpg`,
    });
    if (results.length >= 8) break;
  }
  return results;
}

async function searchViaYouTubeHtml(query: string): Promise<YouTubeSearchCard[]> {
  const res = await fetch(
    `https://www.youtube.com/results?search_query=${encodeURIComponent(query)}`,
    {
      signal: AbortSignal.timeout(6000),
      headers: {
        'User-Agent':
          'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0.0.0 Safari/537.36',
        'Accept-Language': 'en-US,en;q=0.9',
        Cookie: 'SOCS=CAI; CONSENT=YES+cb',
      },
    }
  );
  if (!res.ok) return [];
  const html = await res.text();
  const marker = 'var ytInitialData = ';
  const idx = html.indexOf(marker);
  if (idx === -1) return [];
  const sub = html.slice(idx + marker.length);
  const end = sub.indexOf(';</script>');
  if (end === -1) return [];
  const data = JSON.parse(sub.slice(0, end)) as {
    contents?: {
      twoColumnSearchResultsRenderer?: {
        primaryContents?: {
          sectionListRenderer?: {
            contents?: {
              itemSectionRenderer?: {
                contents?: {
                  videoRenderer?: {
                    videoId?: string;
                    title?: { runs?: { text?: string }[] };
                    ownerText?: { runs?: { text?: string }[] };
                    lengthText?: { simpleText?: string };
                    thumbnail?: { thumbnails?: { url?: string }[] };
                  };
                }[];
              };
            }[];
          };
        };
      };
    };
  };

  const sections =
    data.contents?.twoColumnSearchResultsRenderer?.primaryContents?.sectionListRenderer?.contents ||
    [];
  const results: YouTubeSearchCard[] = [];
  for (const sec of sections) {
    for (const c of sec.itemSectionRenderer?.contents || []) {
      const v = c.videoRenderer;
      if (!v || !v.videoId) continue;
      results.push({
        videoId: v.videoId,
        title: v.title?.runs?.map((r) => r.text || '').join('') || 'YouTube Lesson',
        channel: v.ownerText?.runs?.[0]?.text || 'YouTube Educator',
        duration: v.lengthText?.simpleText || 'Video',
        thumbnail:
          v.thumbnail?.thumbnails?.[0]?.url || `https://i.ytimg.com/vi/${v.videoId}/hqdefault.jpg`,
      });
      if (results.length >= 8) break;
    }
    if (results.length >= 8) break;
  }
  return results;
}

export async function searchYouTubeVideos(
  query: string,
  apiKey?: string
): Promise<YouTubeSearchCard[]> {
  const providers: Array<() => Promise<YouTubeSearchCard[]>> = [];

  if (apiKey && apiKey.trim()) {
    providers.push(() => searchViaYouTubeDataApi(query, apiKey));
  }

  providers.push(
    () => searchViaPiped('https://pipedapi.kavin.rocks', query),
    () => searchViaPiped('https://api.piped.private.coffee', query),
    () => searchViaInvidious('https://yewtu.be', query),
    () => searchViaInvidious('https://inv.nadeko.net', query),
    () => searchViaYouTubeHtml(query)
  );

  for (const provider of providers) {
    try {
      const results = await provider();
      if (results.length > 0) {
        return results;
      }
    } catch {
      // Try next fallback provider
    }
  }

  return [];
}
