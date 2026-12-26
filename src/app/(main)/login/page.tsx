"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import { isAdminEmail } from "@/lib/admin";
import { NEXT_COOKIE, safePath } from "@/lib/redirect";
import AnimatedSection from "@/components/shared/AnimatedSection";
import { Eye, EyeOff, KeyRound, Loader2, ArrowLeft, Mail, Lock } from "lucide-react";
import LogoIcon from "@/components/shared/LogoIcon";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [notice, setNotice] = useState<string | null>(null);
  const [isNew, setIsNew] = useState(false);

  // Remember where the visitor was going, so Google sign-in can return there too
  useEffect(() => {
    const next = safePath(new URLSearchParams(window.location.search).get("redirect"));
    document.cookie = next
      ? `${NEXT_COOKIE}=${encodeURIComponent(next)}; path=/; max-age=1800; samesite=lax`
      : `${NEXT_COOKIE}=; path=/; max-age=0`;
  }, []);
  const router = useRouter();
  const supabase = createClient();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setNotice(null);

    try {
      const { data, error } = isNew
        ? await supabase.auth.signUp({
            email,
            password,
            options: { emailRedirectTo: `${process.env.NEXT_PUBLIC_APP_URL || window.location.origin}/auth/callback` },
          })
        : await supabase.auth.signInWithPassword({ email, password });

      if (error) {
        setError(
          error.code === "invalid_credentials"
            ? "That email and password don't match. If you signed up with Google, use Continue with Google."
            : error.message
        );
      } else if (isNew && data.user?.identities?.length === 0) {
        // Supabase reports success but sends no email when the address is taken
        setIsNew(false);
        setError("This email already has an account. Use Continue with Google, or sign in with your password.");
      } else if (!data.session) {
        setNotice(`We sent a confirmation link to ${email}. Open it to finish creating your account.`);
      } else {
        const next = safePath(new URLSearchParams(window.location.search).get("redirect"));
        if (next) {
          router.push(next);
        } else if (isAdminEmail(data.user?.email)) {
          router.push("/admin");
        } else {
          router.push("/dashboard");
        }
        router.refresh();
      }
    } catch (err) {
      setError("An unexpected error occurred");
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleLogin = async () => {
    setLoading(true);
    setError(null);
    
    try {
      const { error } = await supabase.auth.signInWithOAuth({
        provider: "google",
        options: {
          redirectTo: `${process.env.NEXT_PUBLIC_APP_URL || window.location.origin}/auth/callback`,
        },
      });

      if (error) {
        setError(error.message);
        setLoading(false);
      }
      // Note: On success, it will redirect away from the page
    } catch (err) {
      setError("An unexpected error occurred with Google login");
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-warm-white flex items-center justify-center p-4">
      <AnimatedSection className="w-full max-w-md">
        <div className="bg-cream/50 border border-gold/15 rounded-2xl p-8 shadow-xl shadow-gold/5">
          <div className="text-center mb-8 flex flex-col items-center">
            <LogoIcon className="w-16 h-16 mb-2" />
            <h1 className="font-heading text-2xl font-semibold text-charcoal">{isNew ? "Create your account" : "Sign in to Wedora"}</h1>
            <p className="text-warm-gray text-sm mt-2">{isNew ? "Your order and invitation stay saved here." : "Please sign in to continue."}</p>
          </div>

          <div className="space-y-4 mb-6">
            <button
              type="button"
              onClick={handleGoogleLogin}
              disabled={loading}
              className="w-full bg-white hover:bg-gray-50 text-gray-700 font-medium py-3 px-4 rounded-xl border border-gray-200 transition-colors flex items-center justify-center gap-3 disabled:opacity-50"
            >
              <svg viewBox="0 0 24 24" className="w-5 h-5" xmlns="http://www.w3.org/2000/svg">
                <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
                <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
                <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
                <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
              </svg>
              Continue with Google
            </button>
          </div>

          <div className="flex items-center gap-4 mb-6">
            <div className="flex-1 border-t border-gold/15"></div>
            <span className="text-xs text-warm-gray uppercase tracking-widest font-medium">Or continue with email</span>
            <div className="flex-1 border-t border-gold/15"></div>
          </div>

          <form onSubmit={handleLogin} className="space-y-5">
            <div>
              <label className="block text-xs font-semibold text-charcoal mb-1.5 tracking-wide uppercase">
                Email Address
              </label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-warm-gray" />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full input-luxury pl-10 pr-4 py-3 rounded-xl text-sm text-charcoal"
                  placeholder="you@example.com"
                  required
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-charcoal mb-1.5 tracking-wide uppercase">
                Password
              </label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-warm-gray" />
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full input-luxury pl-10 pr-4 py-3 rounded-xl text-sm text-charcoal"
                  placeholder="••••••••"
                  minLength={isNew ? 8 : undefined}
                  autoComplete={isNew ? "new-password" : "current-password"}
                  required
                />
              </div>
            </div>

            {error && (
              <div className="p-3 rounded-lg bg-red-50 border border-red-100 text-red-600 text-xs">
                {error}
              </div>
            )}

            {notice && (
              <div role="status" className="p-3 rounded-lg bg-emerald-50 border border-emerald-100 text-emerald-800 text-sm">
                {notice}
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full btn-gold py-3.5 rounded-xl text-sm font-semibold tracking-widest uppercase flex items-center justify-center gap-2"
            >
              {loading ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  Please wait...
                </>
              ) : (
                isNew ? "Create Account" : "Sign In"
              )}
            </button>
          </form>

          <p className="mt-6 text-center text-sm text-warm-gray">
            {isNew ? "Already have an account?" : "New to Wedora?"}{" "}
            <button
              type="button"
              onClick={() => { setIsNew(!isNew); setError(null); setNotice(null); }}
              className="font-semibold text-charcoal underline underline-offset-4"
            >
              {isNew ? "Sign in" : "Create an account"}
            </button>
          </p>
        </div>
      </AnimatedSection>
    </div>
  );
}
