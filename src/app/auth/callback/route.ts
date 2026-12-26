import { after, NextResponse } from 'next/server';
import { createServerClient } from '@supabase/ssr';
import { cookies } from 'next/headers';
import { sendWelcomeEmail } from '@/lib/email';
import { isAdminEmail } from '@/lib/admin';
import { NEXT_COOKIE, safePath } from '@/lib/redirect';

export async function GET(request: Request) {
  const { searchParams, origin } = new URL(request.url);
  const code = searchParams.get('code');
  const jar = await cookies();
  const next =
    safePath(decodeURIComponent(jar.get(NEXT_COOKIE)?.value ?? '')) ?? safePath(searchParams.get('next')) ?? '/admin'; // Redirect to admin by default

  if (code) {
    const cookieStore = await cookies();
    const supabase = createServerClient(
      process.env.NEXT_PUBLIC_SUPABASE_URL!,
      process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
      {
        cookies: {
          getAll() {
            return cookieStore.getAll();
          },
          setAll(cookiesToSet) {
            try {
              cookiesToSet.forEach(({ name, value, options }) =>
                cookieStore.set(name, value, options)
              );
            } catch {
              // The `setAll` method was called from a Server Component.
              // This can be ignored if you have middleware refreshing
              // user sessions.
            }
          },
        },
      }
    );

    const { data, error } = await supabase.auth.exchangeCodeForSession(code);
    
    if (!error && data?.user) {
      // Check if user is a brand new signup (created within the last 30 seconds)
      const userCreatedAt = new Date(data.user.created_at).getTime();
      const now = Date.now();
      if (now - userCreatedAt < 30000 && data.user.email) {
        const { email, user_metadata } = data.user;
        after(() => sendWelcomeEmail(email, user_metadata?.full_name || "there"));
      }

      let redirectUrl = next;
      // Smart routing logic
      if (next === '/admin') { // If it was the default redirect
         if (!isAdminEmail(data?.user?.email)) {
           redirectUrl = '/dashboard';
         }
      }
      jar.delete(NEXT_COOKIE);
      return NextResponse.redirect(`${origin}${redirectUrl}`);
    } else {
      console.error("OAuth error:", error);
    }
  }

  // return the user to an error page with instructions
  return NextResponse.redirect(`${origin}/login?error=oauth_failed`);
}
