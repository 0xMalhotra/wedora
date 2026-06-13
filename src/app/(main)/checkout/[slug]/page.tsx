"use client";

import { use, useState, useEffect } from "react";
import { notFound, useRouter } from "next/navigation";
import { getTemplateBySlug } from "@/templates/registry";
import { formatPrice } from "@/lib/utils";
import { createClient } from "@/lib/supabase/client";
import AnimatedSection from "@/components/shared/AnimatedSection";
import GoldDivider from "@/components/shared/GoldDivider";
import { Shield, Clock, Check, CreditCard } from "lucide-react";

declare global {
  interface Window {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    Razorpay: any;
  }
}

export default function CheckoutPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = use(params);
  const template = getTemplateBySlug(slug);
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [email, setEmail] = useState("");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [countryCode, setCountryCode] = useState("+91");
  const [checkingAuth, setCheckingAuth] = useState(true);
  const supabase = createClient();

  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      if (!session) {
        router.push("/login?redirect=/checkout/" + slug);
      } else {
        if (session.user.email) {
          setEmail(session.user.email);
        }
        setCheckingAuth(false);
      }
    });
  }, [supabase, router, slug]);

  if (!template) {
    notFound();
  }

  const loadRazorpayScript = (): Promise<boolean> => {
    return new Promise((resolve) => {
      if (typeof window !== "undefined" && window.Razorpay) {
        resolve(true);
        return;
      }
      const script = document.createElement("script");
      script.src = "https://checkout.razorpay.com/v1/checkout.js";
      script.onload = () => resolve(true);
      script.onerror = () => resolve(false);
      document.body.appendChild(script);
    });
  };

  const handlePayment = async () => {
    if (!email || !name || phone.length !== 10) return;
    const fullPhone = `${countryCode}${phone}`;

    setLoading(true);

    try {
      // 1. Load Razorpay script
      const scriptLoaded = await loadRazorpayScript();
      if (!scriptLoaded) {
        alert("Failed to load payment gateway. Please try again.");
        setLoading(false);
        return;
      }

      // 2. Create order on server
      const res = await fetch("/api/payment/create-order", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          templateSlug: slug,
          templateName: template.name,
          amount: template.price * 100, // Razorpay uses paise
          customerEmail: email,
          customerName: name,
          customerPhone: fullPhone,
        }),
      });

      const orderData = await res.json();

      if (!orderData.success) {
        alert("Failed to create order: " + (orderData.error || "Unknown error"));
        setLoading(false);
        return;
      }

      // 3. Open Razorpay checkout
      const options = {
        key: process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID,
        amount: orderData.amount,
        currency: "INR",
        name: "Wedora",
        description: `${template.name} — Wedding Invitation`,
        order_id: orderData.razorpayOrderId,
        handler: async function (response: { razorpay_payment_id: string; razorpay_order_id: string; razorpay_signature: string }) {
          // 4. Verify payment
          const verifyRes = await fetch("/api/payment/verify", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              razorpay_order_id: response.razorpay_order_id,
              razorpay_payment_id: response.razorpay_payment_id,
              razorpay_signature: response.razorpay_signature,
              orderId: orderData.orderId,
            }),
          });

          const verifyData = await verifyRes.json();

          if (verifyData.success) {
            router.push(`/order/${orderData.orderId}/success`);
          } else {
            alert(`Payment verification failed: ${verifyData.error || "Please contact support."}`);
          }
        },
        prefill: {
          name,
          email,
          contact: fullPhone,
        },
        theme: {
          color: "#C9A84C",
        },
        config: {
          display: {
            blocks: {
              upi: {
                name: "Pay using UPI",
                instruments: [
                  {
                    method: "upi"
                  }
                ]
              }
            },
            sequence: ["block.upi"],
            preferences: {
              show_default_blocks: true
            }
          }
        },
        modal: {
          ondismiss: () => setLoading(false),
        },
      };

      const rzp = new window.Razorpay(options);
      rzp.open();
    } catch (error) {
      console.error("Payment error:", error);
      alert("An error occurred. Please try again.");
    }

    setLoading(false);
  };

  if (checkingAuth) {
    return (
      <div className="min-h-screen bg-warm-white flex items-center justify-center">
        <div className="w-8 h-8 border-4 border-gold/30 border-t-gold rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-warm-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Left: Order Summary */}
          <AnimatedSection>
            <div className="bg-cream/50 rounded-2xl border border-gold/15 p-8">
              <h2 className="font-heading text-2xl font-semibold text-charcoal mb-6">Order Summary</h2>

              <div className="flex gap-4 mb-6">
                <div className="w-20 h-28 rounded-xl bg-gradient-to-br from-champagne to-cream border border-gold/20 flex items-center justify-center flex-shrink-0">
                  <span className="font-heading text-2xl text-gold/40">{template.name.charAt(0)}</span>
                </div>
                <div>
                  <h3 className="font-heading text-lg font-semibold text-charcoal">{template.name}</h3>
                  <p className="text-warm-gray text-sm mt-1">{template.shortDescription}</p>
                  <div className="flex items-center gap-1 mt-2 text-xs text-warm-gray">
                    <Clock className="w-3 h-3" />
                    {template.deliveryDays === 0 ? "Instant delivery" : `${template.deliveryDays} day delivery`}
                  </div>
                </div>
              </div>

              <div className="border-t border-gold/10 pt-4 space-y-3">
                <div className="flex justify-between text-sm items-center">
                  <span className="text-warm-gray">Design</span>
                  <div className="flex flex-col items-end">
                    {template.originalPrice && (
                      <span className="text-gray-400 line-through text-[10px] mb-0.5 font-medium">
                        {formatPrice(template.originalPrice)}
                      </span>
                    )}
                    <span className="text-charcoal font-medium">{formatPrice(template.price)}</span>
                  </div>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-warm-gray">Customization</span>
                  <span className="text-emerald-600 font-medium">Free</span>
                </div>
                <div className="border-t border-gold/10 pt-3 flex justify-between">
                  <span className="font-semibold text-charcoal">Total</span>
                  <span className="font-heading text-2xl font-semibold text-charcoal">
                    {formatPrice(template.price)}
                  </span>
                </div>
              </div>

              {/* Trust signals */}
              <div className="mt-6 space-y-3">
                {[
                  { icon: Shield, text: "Secure payment via Razorpay" },
                  { icon: Check, text: "Unlimited revisions included" },
                  { icon: Clock, text: template.deliveryDays === 0 ? "Instant delivery" : `Delivered in ${template.deliveryDays} business days` },
                ].map(({ icon: Icon, text }) => (
                  <div key={text} className="flex items-center gap-2 text-xs text-warm-gray">
                    <Icon className="w-3.5 h-3.5 text-gold" />
                    {text}
                  </div>
                ))}
              </div>
            </div>
          </AnimatedSection>

          {/* Right: Customer Info + Pay */}
          <AnimatedSection delay={0.15}>
            <div>
              <h2 className="font-heading text-2xl font-semibold text-charcoal mb-2">Complete Your Order</h2>
              <p className="text-warm-gray text-sm mb-8">
                Enter your details to proceed with payment. Wedding details will be collected after payment.
              </p>

              <div className="space-y-5">
                <div>
                  <label className="block text-xs font-semibold text-charcoal mb-1.5 tracking-wide uppercase">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full input-luxury px-4 py-3 rounded-xl text-sm text-charcoal"
                    placeholder="Enter your full name"
                    required
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-charcoal mb-1.5 tracking-wide uppercase">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    value={email}
                    disabled
                    className="w-full input-luxury px-4 py-3 rounded-xl text-sm text-charcoal bg-warm-gray/10 cursor-not-allowed opacity-80"
                    placeholder="your@email.com"
                  />
                  <p className="text-[10px] text-warm-gray mt-1">Bound to your account securely.</p>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-charcoal mb-1.5 tracking-wide uppercase">
                    Phone Number *
                  </label>
                  <div className="flex gap-2">
                    <select
                      value={countryCode}
                      onChange={(e) => setCountryCode(e.target.value)}
                      className="w-24 input-luxury px-2 py-3 rounded-xl text-sm text-charcoal bg-white cursor-pointer"
                    >
                      <option value="+91">🇮🇳 +91</option>
                      <option value="+1">🇺🇸 +1</option>
                      <option value="+44">🇬🇧 +44</option>
                      <option value="+61">🇦🇺 +61</option>
                      <option value="+971">🇦🇪 +971</option>
                    </select>
                    <input
                      type="tel"
                      value={phone}
                      onChange={(e) => {
                        const val = e.target.value.replace(/\D/g, "");
                        if (val.length <= 10) setPhone(val);
                      }}
                      className="flex-1 input-luxury px-4 py-3 rounded-xl text-sm text-charcoal"
                      placeholder="98765 43210"
                      required
                    />
                  </div>
                  <p className="text-[10px] text-warm-gray mt-1.5 leading-relaxed">
                    Important: We require your phone number to contact you immediately in case there are any doubts or missing information regarding your wedding details.
                  </p>
                </div>

                <GoldDivider className="my-6" />

                <button
                  onClick={handlePayment}
                  disabled={loading || !email || !name || phone.length !== 10}
                  className="w-full btn-gold py-4 rounded-full text-sm font-semibold tracking-widest uppercase flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {loading ? (
                    <>
                      <div className="w-4 h-4 border-2 border-charcoal/30 border-t-charcoal rounded-full animate-spin" />
                      Processing...
                    </>
                  ) : (
                    <>
                      <CreditCard className="w-4 h-4" />
                      Pay {formatPrice(template.price)}
                    </>
                  )}
                </button>

                {/* Dev Mode: Bypass Payment */}
                <button
                  onClick={() => router.push(`/order/PI-TEST-${Date.now().toString().slice(-6)}/success`)}
                  disabled={!email || !name || phone.length !== 10}
                  className="w-full mt-2 border border-dashed border-gold/40 text-gold py-3 rounded-full text-xs font-semibold tracking-widest uppercase disabled:opacity-50"
                  title="Skip Razorpay for local testing"
                >
                  Bypass Payment (Test Flow)
                </button>

                <p className="text-center text-[10px] text-warm-gray mt-3">
                  By proceeding, you agree to our terms of service. Payment is processed securely by Razorpay.
                </p>
              </div>
            </div>
          </AnimatedSection>
        </div>
      </div>
    </div>
  );
}
