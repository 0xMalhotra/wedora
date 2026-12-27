"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import TemplateThumb from "@/components/shared/TemplateThumb";
import { getTemplateBySlug } from "@/templates/registry";
import { ORDER_STATUS_LABELS } from "@/lib/constants";
import { formatPrice } from "@/lib/utils";
import { Loader2 } from "lucide-react";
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
    return <div className="flex min-h-[70vh] items-center justify-center"><Loader2 className="h-8 w-8 animate-spin text-primary" aria-label="Loading" /></div>;
  }

  return (
    <div className="st-wrap st-page" style={{ maxWidth: 900 }}>
      <h1>My orders</h1>
      {orders.length === 0 ? (
        <div className="st-panel mt-8 text-center">
          <h2 className="text-2xl">No orders yet</h2>
          <p className="mt-2 text-muted-foreground">Choose a design and see it with your own names first.</p>
          <Link href="/templates" className="st-btn mt-5">See the designs</Link>
        </div>
      ) : (
        <ul className="mt-8 grid gap-5">
          {orders.map((order) => {
            const done = order.order_status === "completed";
            const unpaid = order.payment_status === "pending";
            return (
              <li key={order.id} className="st-panel flex gap-5">
                <div className="st-thumb hidden h-40 w-28 flex-none rounded-xl sm:block"><TemplateThumb slug={order.template_slug} name={order.template_name} /></div>
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <h2 className="text-2xl">{order.template_name}</h2>
                    <span className={`rounded-full px-3 py-1 text-base font-semibold ${done ? "bg-[#e6f4ea] text-[#0f5130]" : unpaid ? "bg-muted text-muted-foreground" : "bg-[#fff0c9] text-[#6b4700]"}`}>
                      {done ? "Online" : unpaid ? "Not paid" : ORDER_STATUS_LABELS[order.order_status] || order.order_status}
                    </span>
                  </div>
                  <p className="mt-2 text-muted-foreground">{formatPrice(order.amount)}, ordered {new Date(order.created_at).toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" })}</p>
                  <p className="text-base text-muted-foreground [overflow-wrap:anywhere]">Order {order.id}</p>
                  <div className="mt-4 flex flex-wrap gap-3">
                    {done && <Link href={`/order/${order.id}/complete`} className="st-btn">Open and share</Link>}
                    {done && <Link href={`/order/${order.id}/details`} className="st-btn line">Edit</Link>}
                    {order.order_status === "awaiting_details" && <Link href={`/order/${order.id}/details`} className="st-btn">Add your details</Link>}
                    {unpaid && getTemplateBySlug(order.template_slug)?.isActive && <Link href={`/preview/${order.template_slug}`} className="st-btn line">Continue</Link>}
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
