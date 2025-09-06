import { NextRequest, NextResponse } from 'next/server';

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ params: string[] }> }
) {
  const resolvedParams = await params;
  const [dimensions, ...rest] = resolvedParams.params;
  const [width, height] = dimensions.split('x').map(Number);
  
  // Create a simple SVG placeholder
  const svg = `
    <svg width="${width}" height="${height}" xmlns="http://www.w3.org/2000/svg">
      <rect width="100%" height="100%" fill="#1a1a2e"/>
      <rect x="10%" y="10%" width="80%" height="80%" fill="#16213e" rx="8"/>
      <circle cx="50%" cy="40%" r="15%" fill="#0f3460"/>
      <rect x="25%" y="65%" width="50%" height="8%" fill="#0f3460" rx="4"/>
      <rect x="30%" y="78%" width="40%" height="6%" fill="#533483" rx="3"/>
    </svg>
  `;

  return new NextResponse(svg, {
    headers: {
      'Content-Type': 'image/svg+xml',
      'Cache-Control': 'public, max-age=31536000',
    },
  });
}
