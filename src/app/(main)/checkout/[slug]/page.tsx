"use client";

import { use, useEffect, useState } from "react";
import Link from "next/link";
import { notFound, useRouter } from "next/navigation";
import { CreditCard, Loader2, Pencil } from "lucide-react";
import TemplateThumb from "@/components/shared/TemplateThumb";
import { planUploads, uploadAll } from "@/components/studio/media";
import { clearDraft, loadDraft, type SavedDraft } from "@/components/studio/useDraft";
import { draftProblems } from "@/lib/invite/draft";
import { useLaunch } from "@/components/store/Launch";
import { priceNow } from "@/lib/price";
import { createClient } from "@/lib/supabase/client";
import { track, visitTag } from "@/lib/track";
import { formatPrice } from "@/lib/utils";
import { getTemplateBySlug } from "@/templates/registry";
import { formatDay } from "@/templates/shared/helpers";

declare global {
  interface Window {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    Razorpay: any;
  }
}

function loadRazorpay(): Promise<void> {
  if (window.Razorpay) return Promise.resolve();
  return new Promise((resolve, reject) => {
    const script = document.createElement("script");
    script.src = "https://checkout.razorpay.com/v1/checkout.js";
    script.onload = () => resolve();
    script.onerror = () => reject(new Error("The payment window could not load. Check your internet and try again."));
    document.body.appendChild(script);
  });
}

const post = async (url: string, body: unknown) => {
  const res = await fetch(url, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) });
  const data = await res.json();
  if (!data.success) throw Object.assign(new Error(data.error || "Something went wrong. Please try again."), { price: data.price as number | undefined });
  return data;
};

const inputClass = "st-input disabled:bg-muted disabled:text-muted-foreground";

export default function CheckoutPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = use(params);
  const template = getTemplateBySlug(slug);
  const router = useRouter();
  const [supabase] = useState(createClient);
  const [saved, setSaved] = useState<SavedDraft | null>(null);
  const [link, setLink] = useState<string | null>(null);
  const [email, setEmail] = useState("");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [status, setStatus] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const shown = priceNow(template?.price ?? 0, useLaunch());
  const [price, setPrice] = useState(shown);

  useEffect(() => {
    (async () => {
      // Details first: nobody should sign in or pay before seeing their own invitation
      const draft = await loadDraft();
      if (!draft || draftProblems(draft.draft).length) return router.replace(`/preview/${slug}`);
      const { data: { session } } = await supabase.auth.getSession();
      if (!session) return router.replace(`/login?redirect=${encodeURIComponent(`/checkout/${slug}`)}`);
      setEmail(session.user.email ?? "");
      setName((n) => n || session.user.user_metadata?.full_name || "");
      setPhone((p) => p || draft.draft.rsvpWhatsApp);
      setSaved(draft);
      track("checkout", slug);
      // The page can be a minute old, and launch places run out
      fetch("/api/launch").then((r) => r.json()).then((l) => setPrice(priceNow(getTemplateBySlug(slug)?.price ?? 0, l))).catch(() => {});
      const { brideName, groomName } = draft.draft;
      fetch(`/api/invite-link?bride=${encodeURIComponent(brideName)}&groom=${encodeURIComponent(groomName)}`)
        .then((r) => r.json())
        .then((r) => setLink(r.link))
        .catch(() => {});
    })();
  }, [router, slug, supabase]);

  if (!template) notFound();
  if (!saved) {
    return (
      <div className="flex min-h-[70vh] items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-primary" aria-label="Loading" />
      </div>
    );
  }

  const { draft, media } = saved;
  const phoneOk = phone.replace(/\D/g, "").length >= 10;

  const pay = async () => {
    setError(null);
    try {
      setStatus("Preparing your invitation...");
      const plan = planUploads(media);
      const [order] = await Promise.all([
        post("/api/payment/create-order", { templateSlug: slug, customerEmail: email, customerName: name, customerPhone: phone, draft, media: plan.media, expected: price, visit: visitTag() }),
        loadRazorpay(),
      ]);
      if (plan.uploads.length) {
        setStatus("Uploading your photos...");
        await uploadAll(supabase, order.orderId, plan.uploads);
      }

      track("pay", slug);
      setStatus("Waiting for your payment...");
      const razorpay = new window.Razorpay({
        key: process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID,
        amount: order.amount,
        currency: "INR",
        name: "Wedora",
        description: `${template.name} wedding invitation`,
        order_id: order.razorpayOrderId,
        prefill: { name, email, contact: phone },
        theme: { color: "#C4145A" },
        config: {
          display: {
            blocks: { upi: { name: "Pay using UPI", instruments: [{ method: "upi" }] } },
            sequence: ["block.upi"],
            preferences: { show_default_blocks: true },
          },
        },
        modal: { ondismiss: () => setStatus(null) },
        handler: async (response: Record<string, string>) => {
          setStatus("Payment received. Putting your invitation online...");
          try {
            const result = await post("/api/payment/verify", { ...response, orderId: order.orderId });
            await clearDraft();
            router.replace(result.redirectUrl);
          } catch (e) {
            setStatus(null);
            setError(e instanceof Error ? e.message : "We could not confirm the payment. Open My Orders in a minute: it checks again.");
          }
        },
      });
      razorpay.open();
    } catch (e) {
      setStatus(null);
      const changed = (e as { price?: number }).price;
      if (changed) setPrice(changed);
      setError(e instanceof Error ? e.message : "Something went wrong. Please try again.");
    }
  };

  return (
    <div className="st-wrap st-page grid gap-10 lg:grid-cols-2 lg:gap-16">
      <section>
        <h1>Check and pay</h1>
        <p className="mt-2 text-muted-foreground">Your invitation goes online as soon as you pay.</p>

        <div className="mt-8 flex gap-5">
          <div className="relative h-44 w-28 flex-none overflow-hidden rounded-xl">
            <TemplateThumb slug={template.slug} name={template.name} />
          </div>
          <div className="min-w-0">
            <p className="font-heading text-2xl font-semibold leading-snug text-foreground [overflow-wrap:anywhere]">
              {draft.groomName} &amp; {draft.brideName}
            </p>
            <p className="mt-2 text-foreground">{formatDay(draft.weddingDate, { weekday: "long", day: "numeric", month: "long", year: "numeric" })}</p>
            <p className="text-muted-foreground">{draft.venue}, {draft.venueCity}</p>
            <p className="mt-2 text-base text-muted-foreground">{template.name} design, {draft.events.length} {draft.events.length === 1 ? "function" : "functions"}</p>
            <Link href={`/preview/${slug}`} className="mt-1 inline-flex h-11 items-center gap-1.5 text-base font-semibold text-foreground underline underline-offset-4">
              <Pencil size={14} aria-hidden /> Change something
            </Link>
          </div>
        </div>

        {link && (
          <div className="mt-6 rounded-xl bg-muted p-4">
            <p className="text-base text-muted-foreground">Your link will be</p>
            <p className="mt-1 font-semibold text-foreground [overflow-wrap:anywhere]">{window.location.host}/{link}</p>
          </div>
        )}
        <p className="mt-4 text-base text-muted-foreground">You can correct details after paying too. The link stays the same.</p>
      </section>

      <section className="st-panel space-y-5 self-start">
        <div>
          <label htmlFor="name" className="block font-semibold">Your name</label>
          <input id="name" value={name} onChange={(e) => setName(e.target.value)} autoComplete="name" className={inputClass} />
        </div>
        <div>
          <label htmlFor="phone" className="block font-semibold">Phone number</label>
          <input id="phone" type="tel" value={phone} onChange={(e) => setPhone(e.target.value)} autoComplete="tel" placeholder="98XXX XXXXX" className={inputClass} />
        </div>
        <div>
          <label htmlFor="email" className="block font-semibold">Email</label>
          <input id="email" value={email} disabled className={inputClass} />
          <p className="mt-1.5 text-base text-muted-foreground">Your order is saved to this account.</p>
        </div>

        <div className="flex items-baseline justify-between border-t border-border pt-5">
          <span className="font-semibold text-foreground">Total</span>
          <span className="font-heading text-3xl font-semibold text-foreground">{formatPrice(price)}</span>
        </div>
        {error && <p role="alert" className="st-alert bad">{error}</p>}
        <button
          type="button"
          onClick={pay}
          disabled={Boolean(status) || !name.trim() || !phoneOk || !email}
          className="st-btn wide"
        >
          {status ? <Loader2 size={18} className="animate-spin" aria-hidden /> : <CreditCard size={18} aria-hidden />}
          <span aria-live="polite">{status ?? `Pay ${formatPrice(price)}`}</span>
        </button>
        <p className="text-center text-base text-muted-foreground">
          UPI, cards and net banking through Razorpay. By paying you agree to our{" "}
          <Link href="/legal/terms" className="underline">terms</Link> and <Link href="/legal/refunds" className="underline">refund policy</Link>.
        </p>
      </section>
    </div>
  );
}
