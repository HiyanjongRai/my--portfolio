import { createHmac, timingSafeEqual } from 'node:crypto';
import { cookies } from 'next/headers';

const SESSION_COOKIE = 'upload_admin_session';

function safeEqual(left: string, right: string) {
  const leftBuffer = Buffer.from(left);
  const rightBuffer = Buffer.from(right);
  return leftBuffer.length === rightBuffer.length && timingSafeEqual(leftBuffer, rightBuffer);
}

export function isValidUploadAccessKey(candidate: string) {
  const configuredKey = process.env.UPLOAD_ACCESS_KEY;
  return Boolean(configuredKey && safeEqual(candidate, configuredKey));
}

function createSessionToken() {
  const key = process.env.UPLOAD_ACCESS_KEY;
  if (!key) return null;
  return createHmac('sha256', key).update('portfolio-upload-session').digest('hex');
}

export async function hasUploadAuthorization() {
  const expectedToken = createSessionToken();
  if (!expectedToken) return false;

  const cookieStore = await cookies();
  const sessionToken = cookieStore.get(SESSION_COOKIE)?.value;
  return Boolean(sessionToken && safeEqual(sessionToken, expectedToken));
}

export async function setUploadAuthorizationCookie() {
  const token = createSessionToken();
  if (!token) return false;

  const cookieStore = await cookies();
  cookieStore.set(SESSION_COOKIE, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'strict',
    path: '/',
    maxAge: 60 * 60 * 12,
  });
  return true;
}
