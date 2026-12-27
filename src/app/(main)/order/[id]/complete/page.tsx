"use client";

import { use, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { createClient } from "@/lib/supabase/client";
import AnimatedSection from "@/components/shared/AnimatedSection";
import { CheckCircle2, Copy, ExternalLink, Sparkles, Loader2 } from "lucide-react";

export default function OrderCompletePage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const router = useRouter();
  const [loading, setLoading] = useState(true);
  const [copied, setCopied] = useState(false);
  const supabase = createClient();
  const [order, setOrder] = useState<any>(null);
  const [slug, setSlug] = useState<string | null>(null);

  useEffect(() => {
    async function verifyOrder() {
      try {
        const { data: { session } } = await supabase.auth.getSession();
        if (!session) {
          router.push(`/login?redirect=${encodeURIComponent(`/order/${id}/complete`)}`);
          return;
        }

        const { data: orderData, error } = await supabase
          .from("orders")
          .select("id, user_id, order_status, wedding_details(url_slug)")
          .eq("id", id)
          .single();

        if (error || !orderData || orderData.user_id !== session.user.id) {
          router.push("/dashboard");
          return;
        }

        setOrder(orderData);
        // Supabase might return an array or object for one-to-one
        const fetchedSlug = Array.isArray((orderData as any).wedding_details) 
          ? (orderData as any).wedding_details[0]?.url_slug 
          : (orderData as any).wedding_details?.url_slug;
          
        if (!fetchedSlug) {
          router.replace(`/order/${id}/details`);
          return;
        }
        setSlug(fetchedSlug);
        setLoading(false);
      } catch (err) {
        console.error(err);
        router.push("/dashboard");
      }
    }
    verifyOrder();
  }, [id, router, supabase]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <Loader2 className="w-8 h-8 text-gold animate-spin" />
      </div>
    );
  }

  // Option B logic: URL is /i/[url_slug]
  const inviteUrl = `${typeof window !== 'undefined' ? window.location.origin : ''}/${slug}`;

  const copyToClipboard = () => {
    navigator.clipboard.writeText(inviteUrl);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="min-h-screen bg-background py-20 px-4 transition-colors duration-300">
      <div className="max-w-2xl mx-auto text-center">
        <AnimatedSection>
          <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-emerald-500/10 border border-emerald-500/20 mb-8">
            <CheckCircle2 className="w-10 h-10 text-emerald-500" />
          </div>
          
          <h1 className="font-heading text-4xl font-semibold text-foreground mb-4">
            Your Invitation is Ready!
          </h1>
          
          <p className="text-muted-foreground mb-10 text-lg">
            It is online now. Share the link with your guests.
          </p>

          {/* Link Card */}
          <div className="bg-muted rounded-3xl p-8 border border-gold/20 shadow-xl shadow-gold/5 mb-10 relative overflow-hidden">
            <div className="absolute top-0 right-0 p-4 opacity-10 pointer-events-none">
              <Sparkles className="w-24 h-24 text-gold" />
            </div>
            
            <h2 className="text-sm font-semibold tracking-widest uppercase text-gold mb-6">Your Live Link</h2>
            
            <div className="flex flex-col sm:flex-row items-center gap-3 bg-background rounded-xl p-2 border border-border">
              <div className="flex-1 px-4 py-3 bg-muted rounded-lg border border-border text-foreground font-medium text-sm truncate w-full sm:w-auto overflow-hidden">
                {inviteUrl}
              </div>
              <button 
                onClick={copyToClipboard}
                className="w-full sm:w-auto px-6 py-3 bg-gold text-white rounded-lg font-semibold text-sm hover:bg-gold-dark transition-colors flex items-center justify-center gap-2 flex-shrink-0"
              >
                {copied ? <CheckCircle2 className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                {copied ? "Copied!" : "Copy"}
              </button>
            </div>
            
            <p className="text-xs text-muted-foreground mt-4">
              Need to fix something? <Link href={`/order/${id}/details`} className="font-semibold underline underline-offset-4 text-foreground">Edit your invitation</Link>. The link stays the same.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link 
              href={`/${slug}`} 
              target="_blank"
              className="w-full sm:w-auto btn-gold px-8 py-4 rounded-full text-sm font-semibold tracking-widest uppercase flex items-center justify-center gap-2 shadow-lg hover:-translate-y-1 transition-all"
            >
              <ExternalLink className="w-4 h-4" />
              Open Invitation
            </Link>
            
            <a
              href={`https://wa.me/?text=${encodeURIComponent(`With joy in our hearts, we invite you to our wedding.\n${inviteUrl}`)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto btn-gold-outline px-8 py-4 rounded-full text-sm font-semibold tracking-widest uppercase"
            >
              Share on WhatsApp
            </a>

            <Link 
              href="/dashboard" 
              className="w-full sm:w-auto px-8 py-4 rounded-full text-sm font-semibold tracking-widest uppercase text-foreground border border-border hover:border-foreground transition-all"
            >
              Go to Dashboard
            </Link>
          </div>
        </AnimatedSection>
      </div>
    </div>
  );
}
