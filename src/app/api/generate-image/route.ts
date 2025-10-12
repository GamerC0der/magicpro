import { NextRequest, NextResponse } from 'next/server';

function createImageFromPixelData(pixelData: number[][], width: number, height: number): string {
  const targetWidth = 128;
  const targetHeight = 128;

  const firstPixel = pixelData[0]?.[0];
  const color = Array.isArray(firstPixel) ? firstPixel : [128, 128, 128];
  const r = Math.max(0, Math.min(255, color[0] || 128));
  const g = Math.max(0, Math.min(255, color[1] || 128));
  const b = Math.max(0, Math.min(255, color[2] || 128));

  const svg = `<svg width="${targetWidth}" height="${targetHeight}" xmlns="http://www.w3.org/2000/svg">
    <rect width="${targetWidth}" height="${targetHeight}" fill="rgb(${r},${g},${b})"/>
  </svg>`;

  return `data:image/svg+xml;base64,${btoa(svg)}`;
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    let pixelData = body.pixelData;

    const width = 128;
    const height = 128;

    if (typeof pixelData === 'string') {
      try {
        pixelData = JSON.parse(pixelData);
      } catch (e) {
        return NextResponse.json({ error: 'Invalid pixel data format' }, { status: 400 });
      }
    }

    if (!pixelData || !Array.isArray(pixelData)) {
      return NextResponse.json({ error: 'Pixel data is required and must be an array' }, { status: 400 });
    }

    const imageDataUrl = createImageFromPixelData(pixelData, width, height);

    return NextResponse.json({
      imageUrl: imageDataUrl,
      width: width,
      height: height,
      description: `Generated ${width}x${height} pixel image`
    });

  } catch (error) {
    return NextResponse.json(
      {
        error: 'Failed to generate image',
        details: error instanceof Error ? error.message : String(error)
      },
      { status: 500 }
    );
  }
}
