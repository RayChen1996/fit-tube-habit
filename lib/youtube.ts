const YOUTUBE_HOSTS = ['youtube.com', 'www.youtube.com', 'm.youtube.com', 'youtu.be', 'www.youtu.be'];

export function isYoutubeUrl(value: string): boolean {
  try {
    const url = new URL(value.trim());
    return YOUTUBE_HOSTS.includes(url.hostname);
  } catch {
    return false;
  }
}

export function extractVideoId(value: string): string | null {
  try {
    const url = new URL(value.trim());

    if (url.hostname.includes('youtu.be')) {
      return url.pathname.replace('/', '').split('?')[0] || null;
    }

    const id = url.searchParams.get('v');
    if (id) {
      return id;
    }

    const shortsMatch = url.pathname.match(/\/shorts\/([\w-]{6,})/);
    if (shortsMatch?.[1]) {
      return shortsMatch[1];
    }

    return null;
  } catch {
    return null;
  }
}
