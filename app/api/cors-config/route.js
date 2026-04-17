import { headers } from 'next/headers';
import { NextResponse } from 'next/server';

export async function GET() {
  const headersList = headers();
  const host = headersList.get('host');
  const protocol =
    headersList.get('x-forwarded-proto') || (host?.includes('localhost') ? 'http' : 'https');
  const origin = `${protocol}://${host}`;

  const corsJson = `[
  {
    "AllowedHeaders": ["*"],
    "AllowedMethods": ["GET", "PUT", "POST", "DELETE", "HEAD"],
    "AllowedOrigins": ["${origin}"],
    "ExposeHeaders": ["ETag"],
    "MaxAgeSeconds": 3000
  }
]`;

  return NextResponse.json({ corsJson });
}
