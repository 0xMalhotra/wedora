"use client";

import { use, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { createClient } from "@/lib/supabase/client";
import { CheckCircle2, Copy, ExternalLink, Loader2, Send } from "lucide-react";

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
        <Loader2 className="w-8 h-8 text-primary animate-spin" />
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
    <div className="st-wrap st-page" style={{ maxWidth: 640 }}>
      <CheckCircle2 size={54} className="text-[#17713f]" aria-hidden />
      <h1 className="mt-4">Your invitation is online</h1>
      <p className="st-lead">Share this link with your guests.</p>
      <div className="st-panel mt-7">
        <p className="text-[21px] font-bold [overflow-wrap:anywhere]">{inviteUrl.replace(/^https?:\/\//, "")}</p>
        <div className="mt-5 grid gap-3 sm:grid-cols-2">
          <a className="st-btn sm:col-span-2" target="_blank" rel="noopener noreferrer" href={`https://wa.me/?text=${encodeURIComponent(`With joy in our hearts, we invite you to our wedding.\n${inviteUrl}`)}`}>
            <Send size={19} aria-hidden /> Send on WhatsApp
          </a>
          <button type="button" className="st-btn line" onClick={copyToClipboard}>{copied ? <CheckCircle2 size={19} aria-hidden /> : <Copy size={19} aria-hidden />}{copied ? "Copied" : "Copy link"}</button>
          <Link href={`/${slug}`} target="_blank" className="st-btn line"><ExternalLink size={19} aria-hidden /> Open it</Link>
        </div>
      </div>
      <p className="mt-6 text-muted-foreground">Something to correct? <Link href={`/order/${id}/details`} className="st-link">Edit your invitation</Link>. The link stays the same.</p>
      <p className="mt-2"><Link href="/dashboard" className="st-link">My orders</Link></p>
    </div>
  );
}
