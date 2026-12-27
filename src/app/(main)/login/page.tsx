"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import { isAdminEmail } from "@/lib/admin";
import { NEXT_COOKIE, safePath } from "@/lib/redirect";
import { Loader2 } from "lucide-react";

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
    <div className="st-wrap st-page" style={{ maxWidth: 500 }}>
      <h1>{isNew ? "Create your account" : "Sign in"}</h1>
      <p className="st-lead">{isNew ? "Your order and invitation stay saved here." : "To pay for an invitation, or open one you already have."}</p>

      <button type="button" onClick={handleGoogleLogin} disabled={loading} className="st-btn line wide mt-7">
        <svg viewBox="0 0 24 24" className="w-5 h-5" xmlns="http://www.w3.org/2000/svg">
                <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
                <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
                <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
                <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
              </svg>
        Continue with Google
      </button>
      <p className="my-5 flex items-center gap-4 text-muted-foreground before:h-px before:flex-1 before:bg-border after:h-px after:flex-1 after:bg-border">or use your email</p>

      <form onSubmit={handleLogin} className="space-y-4">
        <label className="st-field">Email
          <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} autoComplete="email" required />
        </label>
        <label className="st-field">Password{isNew && ", at least 8 characters"}
          <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} minLength={isNew ? 8 : undefined} autoComplete={isNew ? "new-password" : "current-password"} required />
        </label>
        {error && <p role="alert" className="st-alert bad">{error}</p>}
        {notice && <p role="status" className="st-alert good">{notice}</p>}
        <button type="submit" disabled={loading} className="st-btn wide">
          {loading && <Loader2 size={19} className="animate-spin" aria-hidden />}
          {loading ? "Please wait..." : isNew ? "Create account" : "Sign in"}
        </button>
      </form>
      <p className="mt-6 text-center">
        {isNew ? "Already have an account?" : "New to Wedora?"}{" "}
        <button type="button" onClick={() => { setIsNew(!isNew); setError(null); setNotice(null); }} className="st-link min-h-11 px-1">
          {isNew ? "Sign in" : "Create an account"}
        </button>
      </p>
    </div>
  );
}
