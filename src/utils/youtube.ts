export interface YouTubeSearchResult {
  videoId: string;
  title: string;
  channel: string;
  duration: string;
  thumbnail: string;
}

export type ParsedYouTubeLink =
  | { kind: 'video'; videoId: string }
  | { kind: 'playlist'; playlistId: string }
  | { kind: 'video_playlist'; videoId: string; playlistId: string };

export function parseYouTubeUrl(rawInput: string): ParsedYouTubeLink | null {
  const input = rawInput.trim();
  if (!input) return null;

  const isYouTubeDomain = /(?:youtube\.com|youtu\.be)/i.test(input);
  if (!isYouTubeDomain) return null;

  const videoMatch = input.match(
    /(?:youtube\.com\/(?:watch\?(?:.*&)?v=|embed\/|shorts\/|live\/)|youtu\.be\/)([a-zA-Z0-9_-]{11})/i
  );
  const listMatch = input.match(/[?&]list=([a-zA-Z0-9_-]{10,})/i);

  const videoId = videoMatch?.[1];
  const playlistId = listMatch?.[1];

  if (videoId && playlistId) {
    return { kind: 'video_playlist', videoId, playlistId };
  }
  if (playlistId) {
    return { kind: 'playlist', playlistId };
  }
  if (videoId) {
    return { kind: 'video', videoId };
  }

  return null;
}

export function buildYouTubeEmbedUrl(parsed: ParsedYouTubeLink, autoplay = true): string {
  const auto = autoplay ? '1' : '0';
  if (parsed.kind === 'playlist') {
    return `https://www.youtube-nocookie.com/embed/videoseries?list=${encodeURIComponent(
      parsed.playlistId
    )}&autoplay=${auto}&rel=0`;
  }
  if (parsed.kind === 'video_playlist') {
    return `https://www.youtube-nocookie.com/embed/${encodeURIComponent(
      parsed.videoId
    )}?list=${encodeURIComponent(parsed.playlistId)}&autoplay=${auto}&rel=0`;
  }
  return `https://www.youtube-nocookie.com/embed/${encodeURIComponent(
    parsed.videoId
  )}?autoplay=${auto}&rel=0`;
}
