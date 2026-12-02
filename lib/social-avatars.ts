import { socialLinks } from '@/data/portfolio';

export type SocialPlatform = 'YouTube' | 'Instagram' | 'TikTok' | 'Pinterest' | 'Facebook';

const allowedImageHosts: Record<SocialPlatform, string[]> = {
  YouTube: ['yt3.ggpht.com', 'yt3.googleusercontent.com'],
  Instagram: ['fbcdn.net', 'fbsbx.com', 'cdninstagram.com'],
  TikTok: ['tiktokcdn.com', 'tiktokcdn-us.com'],
  Pinterest: ['i.pinimg.com'],
  Facebook: ['fbcdn.net', 'fbsbx.com'],
};

function safeHttpsUrl(value: unknown, platform: SocialPlatform): string | undefined {
  if (typeof value !== 'string') return undefined;

  try {
    const url = new URL(value);
    const allowed = allowedImageHosts[platform].some((host) =>
      host.includes('.') ? url.hostname === host || url.hostname.endsWith(`.${host}`) : url.hostname.endsWith(host)
    );
    return url.protocol === 'https:' && allowed ? url.toString() : undefined;
  } catch {
    return undefined;
  }
}

async function getJson(url: string, headers?: HeadersInit): Promise<unknown> {
  const response = await fetch(url, { headers, cache: 'no-store', signal: AbortSignal.timeout(7000) });
  if (!response.ok) throw new Error(`Social avatar request failed (${response.status}).`);
  return response.json();
}

async function getYouTubeAvatar(): Promise<string | undefined> {
  const key = process.env.YOUTUBE_API_KEY;
  if (!key) return undefined;

  const handle = new URL(socialLinks.youtube).pathname.replace(/^\/@?/, '');
  const endpoint = new URL('https://www.googleapis.com/youtube/v3/channels');
  endpoint.search = new URLSearchParams({ part: 'snippet', forHandle: handle, key }).toString();
  const result = await getJson(endpoint.toString()) as {
    items?: Array<{ snippet?: { thumbnails?: { high?: { url?: string }; medium?: { url?: string }; default?: { url?: string } } } }>;
  };
  const thumbnails = result.items?.[0]?.snippet?.thumbnails;
  return safeHttpsUrl(thumbnails?.high?.url ?? thumbnails?.medium?.url ?? thumbnails?.default?.url, 'YouTube');
}

async function getTikTokAvatar(): Promise<string | undefined> {
  const token = process.env.TIKTOK_ACCESS_TOKEN;
  if (!token) return undefined;

  const endpoint = 'https://open.tiktokapis.com/v2/user/info/?fields=avatar_url,avatar_url_100,avatar_large_url';
  const result = await getJson(endpoint, { Authorization: `Bearer ${token}` }) as {
    data?: { user?: { avatar_large_url?: string; avatar_url?: string; avatar_url_100?: string } };
  };
  const user = result.data?.user;
  return safeHttpsUrl(user?.avatar_large_url ?? user?.avatar_url ?? user?.avatar_url_100, 'TikTok');
}

async function getPinterestAvatar(): Promise<string | undefined> {
  const token = process.env.PINTEREST_ACCESS_TOKEN;
  if (!token) return undefined;

  const result = await getJson('https://api.pinterest.com/v5/user_account', {
    Authorization: `Bearer ${token}`,
  }) as { profile_image?: string };
  return safeHttpsUrl(result.profile_image, 'Pinterest');
}

async function getInstagramAvatar(): Promise<string | undefined> {
  const token = process.env.META_ACCESS_TOKEN;
  const accountId = process.env.INSTAGRAM_ACCOUNT_ID;
  if (!token || !accountId) return undefined;

  const endpoint = new URL(`https://graph.facebook.com/${process.env.META_GRAPH_API_VERSION || 'v27.0'}/${encodeURIComponent(accountId)}`);
  endpoint.search = new URLSearchParams({ fields: 'profile_picture_url' }).toString();
  const result = await getJson(endpoint.toString(), { Authorization: `Bearer ${token}` }) as { profile_picture_url?: string };
  return safeHttpsUrl(result.profile_picture_url, 'Instagram');
}

async function getFacebookAvatar(): Promise<string | undefined> {
  const token = process.env.META_ACCESS_TOKEN;
  const userId = process.env.FACEBOOK_USER_ID;
  if (!token || !userId) return undefined;

  const endpoint = new URL(`https://graph.facebook.com/${process.env.META_GRAPH_API_VERSION || 'v27.0'}/${encodeURIComponent(userId)}/picture`);
  endpoint.search = new URLSearchParams({ type: 'large', redirect: 'false' }).toString();
  const result = await getJson(endpoint.toString(), { Authorization: `Bearer ${token}` }) as { data?: { url?: string } };
  return safeHttpsUrl(result.data?.url, 'Facebook');
}

export async function getSocialAvatar(platform: SocialPlatform): Promise<string | undefined> {
  switch (platform) {
    case 'YouTube': return getYouTubeAvatar();
    case 'Instagram': return getInstagramAvatar();
    case 'TikTok': return getTikTokAvatar();
    case 'Pinterest': return getPinterestAvatar();
    case 'Facebook': return getFacebookAvatar();
  }
}
