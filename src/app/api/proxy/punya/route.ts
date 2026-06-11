import { NextResponse } from 'next/server';

export async function GET() {
  try {
    const response = await fetch('https://punyainvites.framer.website/', {
      headers: {
        // Bypass user agent blocks
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36'
      }
    });
    
    if (!response.ok) {
      return new NextResponse('Failed to fetch punya design', { status: 500 });
    }
    
    let html = await response.text();
    
    // Replace the Framer URL to hide it
    html = html.replace(/punyainvites\.framer\.website/g, 'wedora.com');
    // Remove the Framer badge and editing scripts just in case
    html = html.replace(/<script>try\{if\(localStorage\.getItem\("__framer_force_showing_editorbar_since"\).*?<\/script>/g, '');
    html = html.replace(/<!-- Made in Framer.*?-->/g, '');
    
    return new NextResponse(html, {
      headers: {
        'Content-Type': 'text/html; charset=utf-8',
        'Cache-Control': 's-maxage=60, stale-while-revalidate=300',
        // Critical: Do NOT include X-Frame-Options or Content-Security-Policy headers
        // This allows our iframe to load it
      }
    });
  } catch (error) {
    console.error('Proxy error:', error);
    return new NextResponse('Error loading template', { status: 500 });
  }
}
