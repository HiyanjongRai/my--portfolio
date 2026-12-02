import { NextResponse } from 'next/server';
import { isValidUploadAccessKey, setUploadAuthorizationCookie } from '@/lib/upload-auth';

export async function POST(request: Request) {
  if (!process.env.UPLOAD_ACCESS_KEY) {
    return NextResponse.json({ error: 'Upload access is not configured on the server.' }, { status: 503 });
  }

  let accessKey: unknown;
  try {
    ({ accessKey } = await request.json());
  } catch {
    return NextResponse.json({ error: 'Invalid request.' }, { status: 400 });
  }

  if (typeof accessKey !== 'string' || !isValidUploadAccessKey(accessKey)) {
    return NextResponse.json({ error: 'Invalid access key.' }, { status: 401 });
  }

  if (!(await setUploadAuthorizationCookie())) {
    return NextResponse.json({ error: 'Upload access is not configured on the server.' }, { status: 503 });
  }

  return NextResponse.json({ success: true });
}
