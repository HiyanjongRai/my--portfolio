import { getSocialAvatar, type SocialPlatform } from '@/lib/social-avatars';

const platformBySlug: Record<string, SocialPlatform> = {
  youtube: 'YouTube',
  instagram: 'Instagram',
  tiktok: 'TikTok',
  pinterest: 'Pinterest',
  facebook: 'Facebook',
};

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ platform: string }> }
) {
  const { platform: slug } = await params;
  const platform = platformBySlug[slug.toLowerCase()];
  if (!platform) return new Response('Unknown social platform.', { status: 404 });

  try {
    const imageUrl = await getSocialAvatar(platform);
    if (!imageUrl) return new Response('Profile photo is not connected yet.', { status: 404 });

    const image = await fetch(imageUrl, {
      cache: 'no-store',
      signal: AbortSignal.timeout(7000),
    });
    const contentType = image.headers.get('content-type') ?? '';
    if (!image.ok || !contentType.startsWith('image/')) {
      return new Response('Profile photo could not be fetched.', { status: 502 });
    }

    return new Response(image.body, {
      headers: {
        'Content-Type': contentType,
        'Cache-Control': 'private, no-store, no-cache, must-revalidate',
        Pragma: 'no-cache',
        'X-Content-Type-Options': 'nosniff',
      },
    });
  } catch {
    return new Response('Profile photo is temporarily unavailable.', { status: 502 });
  }
}
