import { NextRequest, NextResponse } from 'next/server';

export async function GET(request: NextRequest) {
  try {
    const response = await fetch('https://fast-orchid-574806.framer.app/', {
      headers: {
        // Sometimes Framer checks user agents
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36'
      }
    });
    
    if (!response.ok) {
      return new NextResponse('Failed to fetch premium design', { status: 500 });
    }
    
    let html = await response.text();
    
    // Mask the original Framer URL to hide it from inspection
    html = html.replace(/fast-orchid-574806\.framer\.app/g, 'wedora.com');
    // Also remove the Framer badge and editing scripts just in case
    html = html.replace(/<script>try\{if\(localStorage\.getItem\("__framer_force_showing_editorbar_since"\).*?<\/script>/g, '');
    html = html.replace(/<!-- Made in Framer.*?-->/g, '');

    // Replace hardcoded names with the actual bride/groom names from query params
    const searchParams = request.nextUrl.searchParams;
    const brideName = searchParams.get('bride');
    const groomName = searchParams.get('groom');

    if (brideName) {
      // The Framer site uses "Varsha's" (possessive) and "Varsha" in text nodes
      // Replace possessive form first to avoid double replacement
      html = html.replace(/Varsha's/g, `${brideName}'s`);
      html = html.replace(/Varsha/g, brideName);
    }
    if (groomName) {
      html = html.replace(/Abhishek/g, groomName);
    }
    
    return new NextResponse(html, {
      headers: {
        'Content-Type': 'text/html; charset=utf-8',
        'Cache-Control': 's-maxage=60, stale-while-revalidate=300'
      }
    });
  } catch (error) {
    console.error('Proxy error:', error);
    return new NextResponse('Error loading template', { status: 500 });
  }
}
