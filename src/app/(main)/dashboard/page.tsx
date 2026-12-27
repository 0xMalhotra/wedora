"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import AnimatedSection from "@/components/shared/AnimatedSection";
import GoldDivider from "@/components/shared/GoldDivider";
import { ORDER_STATUS_LABELS, ORDER_STATUS_COLORS } from "@/lib/constants";
import { Package, FileText, Clock, Eye, ExternalLink, Loader2 } from "lucide-react";
import { createClient } from "@/lib/supabase/client";

export default function DashboardPage() {
  const [orders, setOrders] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const router = useRouter();
  const supabase = createClient();

  useEffect(() => {
    async function fetchOrders() {
      try {
        const { data: { session } } = await supabase.auth.getSession();
        if (!session?.user) {
          router.push("/login");
          return;
        }

        const { data, error } = await supabase
          .from("orders")
          .select("*")
          .eq("user_id", session.user.id)
          .order("created_at", { ascending: false });

        if (error) throw error;
        setOrders(data || []);

        // If a payment went through but this site never heard back, deliver it now
        const recent = Date.now() - 7 * 86_400_000;
        const unpaid = (data || []).filter((o) => o.payment_status === "pending" && Date.parse(o.created_at) > recent).slice(0, 5);
        const checks = await Promise.all(
          unpaid.map((o) =>
            fetch("/api/payment/recover", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ orderId: o.id }) })
              .then((r) => r.json())
              .then((r) => ({ id: o.id, ...r }))
              .catch(() => ({ id: o.id, paid: false })),
          ),
        );
        const found = new Map(checks.filter((c) => c.paid).map((c) => [c.id, c.link ? "completed" : "awaiting_details"]));
        if (found.size) setOrders((all) => all.map((o) => (found.has(o.id) ? { ...o, payment_status: "paid", order_status: found.get(o.id) } : o)));
      } catch (err) {
        console.error("Error fetching orders:", err);
      } finally {
        setLoading(false);
      }
    }

    fetchOrders();
  }, [supabase]);

  if (loading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <Loader2 className="w-8 h-8 text-gold animate-spin" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background transition-colors duration-300">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
        {/* Header */}
        <AnimatedSection>
          <div className="mb-10">
            <h1 className="font-heading text-3xl font-semibold text-foreground">My Orders</h1>
            <p className="text-muted-foreground text-sm mt-2">Open, share and edit your invitations</p>
          </div>
        </AnimatedSection>

        {/* Orders */}
        {orders.length === 0 ? (
          <AnimatedSection>
            <div className="text-center py-20 bg-muted/30 rounded-2xl border border-border">
              <Package className="w-12 h-12 mx-auto text-gold/30 mb-4" />
              <h3 className="font-heading text-xl font-semibold text-foreground mb-2">No orders yet</h3>
              <p className="text-muted-foreground text-sm mb-6">Browse our designs and create your perfect wedding invitation.</p>
              <Link href="/templates" className="btn-gold px-6 py-3 rounded-full text-xs font-semibold tracking-widest uppercase">
                Browse Designs
              </Link>
            </div>
          </AnimatedSection>
        ) : (
          <div className="space-y-6">
            {orders.map((order, i) => (
              <AnimatedSection key={order.id} delay={i * 0.1}>
                <div className="bg-background rounded-2xl border border-border overflow-hidden">
                  {/* Order header */}
                  <div className="p-6 border-b border-border">
                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                      <div>
                        <p className="text-xs text-muted-foreground font-mono">Order {order.id}</p>
                        <h3 className="font-heading text-xl font-semibold text-foreground mt-1">{order.template_name}</h3>
                      </div>
                      <span className={`inline-flex items-center px-3 py-1.5 rounded-full text-xs font-semibold ${ORDER_STATUS_COLORS[order.order_status] || "bg-gray-100 text-gray-800"}`}>
                        {ORDER_STATUS_LABELS[order.order_status] || order.order_status}
                      </span>
                    </div>
                  </div>

                  {/* Order details */}
                  <div className="p-6">
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-6">
                      <div>
                        <span className="text-[10px] font-semibold text-gold tracking-widest uppercase">Design</span>
                        <p className="text-sm text-foreground mt-1">{order.template_name}</p>
                      </div>
                      <div>
                        <span className="text-[10px] font-semibold text-gold tracking-widest uppercase">Amount</span>
                        <p className="text-sm text-foreground mt-1">₹{order.amount}</p>
                      </div>
                      <div>
                        <span className="text-[10px] font-semibold text-gold tracking-widest uppercase">Payment</span>
                        <p className="text-sm text-emerald-600 font-medium mt-1 capitalize">{order.payment_status}</p>
                      </div>
                      <div>
                        <span className="text-[10px] font-semibold text-gold tracking-widest uppercase">Ordered</span>
                        <p className="text-sm text-foreground mt-1">{new Date(order.created_at).toLocaleDateString()}</p>
                      </div>
                    </div>

                    {/* Actions */}
                    <div className="flex flex-wrap gap-3">
                      {order.order_status === "awaiting_details" && (
                        <Link href={`/order/${order.id}/details`} className="btn-gold px-5 py-2.5 rounded-full text-xs font-semibold flex items-center gap-2">
                          <FileText className="w-3.5 h-3.5" />
                          Add Your Details
                        </Link>
                      )}
                      {order.order_status === "completed" && (
                        <Link href={`/order/${order.id}/complete`} className="btn-gold px-5 py-2.5 rounded-full text-xs font-semibold flex items-center gap-2">
                          <ExternalLink className="w-3.5 h-3.5" />
                          Open and Share Invitation
                        </Link>
                      )}
                      {order.order_status === "completed" && (
                        <Link href={`/order/${order.id}/details`} className="btn-gold-outline px-5 py-2.5 rounded-full text-xs font-semibold flex items-center gap-2">
                          <FileText className="w-3.5 h-3.5" />
                          Edit Invitation
                        </Link>
                      )}
                      {order.payment_status === "pending" && <Link href={`/preview/${order.template_slug}`} className="btn-gold-outline px-5 py-2.5 rounded-full text-xs font-semibold flex items-center gap-2">
                        <Eye className="w-3.5 h-3.5" />
                        Continue
                      </Link>}
                    </div>
                  </div>
                </div>
              </AnimatedSection>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
