import { NextRequest, NextResponse } from 'next/server';
import { S3Client, PutObjectCommand } from '@aws-sdk/client-s3';

const s3Client = new S3Client({
  region: 'us-east-1',
  endpoint: process.env.S3_ENDPOINT,
  forcePathStyle: true,
  credentials: {
    accessKeyId: process.env.S3_ACCESS_KEY!,
    secretAccessKey: process.env.S3_SECRET_KEY!,
  },
});

export async function POST(request: NextRequest) {
  try {
    const { html } = await request.json();

    if (!html) {
      return NextResponse.json({ error: 'HTML content is required' }, { status: 400 });
    }

    if (!process.env.S3_BUCKET) {
      return NextResponse.json({ error: 'S3 bucket not configured' }, { status: 500 });
    }

    const uuid = crypto.randomUUID();
    const key = `${uuid}.html`;

    const command = new PutObjectCommand({
      Bucket: process.env.S3_BUCKET,
      Key: key,
      Body: html,
      ContentType: 'text/html',
    });

    await s3Client.send(command);

    const url = `${request.nextUrl.origin}/s/${uuid}`;

    return NextResponse.json({ url });
  } catch (error) {
    console.error('Deploy error:', error);
    return NextResponse.json({ error: 'Failed to deploy' }, { status: 500 });
  }
}
