"use client";

import { use, useState, useEffect } from "react";
import Link from "next/link";
import { ArrowLeft, Download, Save, User, Calendar, MapPin, Music, Image, Loader2 } from "lucide-react";
import { createClient } from "@/lib/supabase/client";
import { formatPrice } from "@/lib/utils";

const statusOptions = [
  "pending_payment", "awaiting_details", "information_received", "in_progress", "revision_requested", "completed", "cancelled"
];

export default function AdminOrderDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const [order, setOrder] = useState<any>(null);
  const [details, setDetails] = useState<any>(null);
  const [status, setStatus] = useState("");
  const [loading, setLoading] = useState(true);
  const [updating, setUpdating] = useState(false);
  const supabase = createClient();

  useEffect(() => {
    async function fetchOrderData() {
      try {
        // Fetch Order
        const { data: orderData, error: orderError } = await supabase
          .from("orders")
          .select("*")
          .eq("id", id)
          .single();

        if (orderError) throw orderError;
        setOrder(orderData);
        setStatus(orderData.order_status);

        // Fetch Details
        const { data: detailsData } = await supabase
          .from("wedding_details")
          .select("*")
          .eq("order_id", id)
          .single();

        if (detailsData) {
          setDetails(detailsData);
        }
      } catch (err) {
        console.error("Error fetching order details:", err);
      } finally {
        setLoading(false);
      }
    }
    fetchOrderData();
  }, [id, supabase]);

  const handleUpdateStatus = async () => {
    setUpdating(true);
    try {
      const res = await fetch("/api/admin/update-order", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ orderId: id, status }),
      });
      
      const data = await res.json();
      if (!data.success) throw new Error(data.error || "Failed to update");
      
      alert("Status updated successfully! (Automated emails sent if applicable)");
    } catch (err: any) {
      console.error(err);
      alert("Failed to update status: " + err.message);
    } finally {
      setUpdating(false);
    }
  };

  if (loading) {
    return (
      <div className="p-6 md:p-8 flex items-center justify-center min-h-[60vh]">
        <Loader2 className="w-8 h-8 text-gold animate-spin" />
      </div>
    );
  }

  if (!order) {
    return (
      <div className="p-6 md:p-8">
        <Link href="/admin/orders" className="text-gold flex items-center gap-2"><ArrowLeft className="w-4 h-4" /> Back to Orders</Link>
        <h1 className="mt-6 text-2xl text-charcoal">Order Not Found</h1>
      </div>
    );
  }

  // Parse events safely
  let eventsList = [];
  if (details?.events_json) {
    try {
      eventsList = JSON.parse(details.events_json);
    } catch(e) {}
  }

  return (
    <div className="p-6 md:p-8">
      <Link href="/admin/orders" className="inline-flex items-center gap-2 text-warm-gray text-sm hover:text-charcoal mb-6">
        <ArrowLeft className="w-4 h-4" /> Back to Orders
      </Link>

      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-8">
        <div>
          <h1 className="text-2xl font-semibold text-charcoal">Order {id}</h1>
          <p className="text-warm-gray text-sm mt-1">{order.template_name} — {order.customer_name || "Guest"}</p>
        </div>
        <Link href={`/preview/${order.template_slug}`} target="_blank" className="btn-gold-outline px-5 py-2.5 rounded-full text-xs font-semibold inline-flex items-center gap-2">
          Preview Design
        </Link>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main content */}
        <div className="lg:col-span-2 space-y-6">
          {/* Customer Info */}
          <div className="bg-warm-white rounded-xl border border-gold/10 p-6">
            <h3 className="font-semibold text-charcoal flex items-center gap-2 mb-4">
              <User className="w-4 h-4 text-gold" /> Customer Information
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div><span className="text-[10px] text-gold uppercase tracking-wider font-semibold">Name</span><p className="text-sm text-charcoal mt-1">{order.customer_name || "Guest"}</p></div>
              <div><span className="text-[10px] text-gold uppercase tracking-wider font-semibold">Email</span><p className="text-sm text-charcoal mt-1">{order.customer_email || "Not Provided"}</p></div>
            </div>
          </div>

          {/* Wedding Details */}
          {details ? (
            <div className="bg-warm-white rounded-xl border border-gold/10 p-6">
              <h3 className="font-semibold text-charcoal flex items-center gap-2 mb-4">
                <Calendar className="w-4 h-4 text-gold" /> Wedding Details
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
                <div><span className="text-[10px] text-gold uppercase tracking-wider font-semibold">Bride</span><p className="text-sm text-charcoal mt-1">{details.bride_name}</p></div>
                <div><span className="text-[10px] text-gold uppercase tracking-wider font-semibold">Groom</span><p className="text-sm text-charcoal mt-1">{details.groom_name}</p></div>
                <div><span className="text-[10px] text-gold uppercase tracking-wider font-semibold">Date</span><p className="text-sm text-charcoal mt-1">{details.wedding_date}</p></div>
                <div><span className="text-[10px] text-gold uppercase tracking-wider font-semibold">Venue</span><p className="text-sm text-charcoal mt-1">{details.venue_name}, {details.venue_city}</p></div>
                {details.google_maps_link && (
                  <div className="col-span-2"><span className="text-[10px] text-gold uppercase tracking-wider font-semibold">Maps Link</span><p className="text-sm text-charcoal mt-1"><a href={details.google_maps_link} target="_blank" className="text-blue-500 hover:underline">{details.google_maps_link}</a></p></div>
                )}
              </div>

              {eventsList.length > 0 && (
                <>
                  <h4 className="text-xs font-semibold text-charcoal mb-2 mt-4">Events</h4>
                  <div className="space-y-2">
                    {eventsList.map((event: any, i: number) => (
                      <div key={i} className="bg-cream/40 rounded-lg p-3 flex items-center justify-between text-sm">
                        <span className="font-medium text-charcoal">{event.name}</span>
                        <span className="text-warm-gray">{event.date} at {event.time} — {event.venue}</span>
                      </div>
                    ))}
                  </div>
                </>
              )}
            </div>
          ) : (
            <div className="bg-warm-white rounded-xl border border-gold/10 p-6 text-center text-warm-gray">
              <Calendar className="w-8 h-8 text-gold/50 mx-auto mb-3" />
              <p className="text-sm">Wedding details have not been submitted yet.</p>
            </div>
          )}

          {/* Uploaded Files */}
          <div className="bg-warm-white rounded-xl border border-gold/10 p-6 text-center text-warm-gray">
            <Image className="w-8 h-8 text-gold/50 mx-auto mb-3" />
            <p className="text-sm">No files uploaded yet.</p>
          </div>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Status */}
          <div className="bg-warm-white rounded-xl border border-gold/10 p-6">
            <h3 className="font-semibold text-charcoal mb-4">Order Status</h3>
            <select
              value={status}
              onChange={(e) => setStatus(e.target.value)}
              className="w-full px-3 py-2.5 rounded-lg border border-gold/15 text-sm text-charcoal bg-warm-white mb-3"
            >
              {statusOptions.map((s) => (
                <option key={s} value={s}>{s.replace(/_/g, " ").replace(/\b\w/g, l => l.toUpperCase())}</option>
              ))}
            </select>
            <button 
              onClick={handleUpdateStatus} 
              disabled={updating}
              className="w-full btn-gold py-2.5 rounded-lg text-xs font-semibold flex items-center justify-center gap-2 disabled:opacity-50"
            >
              {updating ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Save className="w-3.5 h-3.5" />} 
              Update Status
            </button>
          </div>

          {/* Payment */}
          <div className="bg-warm-white rounded-xl border border-gold/10 p-6">
            <h3 className="font-semibold text-charcoal mb-4">Payment</h3>
            <div className="space-y-3">
              <div className="flex justify-between text-sm"><span className="text-warm-gray">Amount</span><span className="text-charcoal font-medium">{formatPrice(order.amount)}</span></div>
              <div className="flex justify-between text-sm"><span className="text-warm-gray">Status</span><span className="text-emerald-600 font-medium capitalize">{order.payment_status}</span></div>
              <div className="flex justify-between text-sm"><span className="text-warm-gray">Date</span><span className="text-charcoal">{new Date(order.created_at).toLocaleDateString()}</span></div>
            </div>
          </div>

          {/* Admin Notes */}
          {/* <div className="bg-warm-white rounded-xl border border-gold/10 p-6">
            <h3 className="font-semibold text-charcoal mb-4">Admin Notes</h3>
            <textarea
              placeholder="Add a note..."
              className="w-full px-3 py-2.5 rounded-lg border border-gold/15 text-sm text-charcoal bg-warm-white h-24 resize-none mb-3"
            />
            <button className="w-full btn-gold-outline py-2 rounded-lg text-xs font-semibold">
              Save Note
            </button>
          </div> */}
        </div>
      </div>
    </div>
  );
}
