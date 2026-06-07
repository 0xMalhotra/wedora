"use client";

import { use, useState } from "react";
import Link from "next/link";
import { ArrowLeft, Download, Save, User, Calendar, MapPin, Music, Image } from "lucide-react";

// Demo data
const orderDetail = {
  id: "PI-2026-001",
  customer: { name: "Priya Sharma", email: "priya@example.com", phone: "+91 98765 43210" },
  template: { name: "Royal Udaivilas", slug: "royal-udaivilas" },
  status: "awaiting_details",
  amount: 2999,
  paymentStatus: "captured",
  createdAt: "2026-06-06",
  weddingDetails: {
    brideName: "Priya",
    groomName: "Rahul",
    weddingDate: "2026-12-15",
    venue: "The Oberoi Udaivilas",
    venueCity: "Udaipur, Rajasthan",
    events: [
      { name: "Mehendi", date: "2026-12-14", time: "4:00 PM", venue: "Poolside" },
      { name: "Wedding", date: "2026-12-15", time: "6:00 PM", venue: "Main Terrace" },
    ],
  },
  uploads: [
    { name: "bride_photo.jpg", type: "image", size: "2.4 MB" },
    { name: "groom_photo.jpg", type: "image", size: "1.8 MB" },
  ],
};

const statusOptions = [
  "pending_payment", "awaiting_details", "information_received", "in_progress", "revision_requested", "completed", "cancelled"
];

export default function AdminOrderDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const [status, setStatus] = useState(orderDetail.status);
  const [note, setNote] = useState("");

  return (
    <div className="p-6 md:p-8">
      <Link href="/admin/orders" className="inline-flex items-center gap-2 text-warm-gray text-sm hover:text-charcoal mb-6">
        <ArrowLeft className="w-4 h-4" /> Back to Orders
      </Link>

      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-8">
        <div>
          <h1 className="text-2xl font-semibold text-charcoal">Order {id}</h1>
          <p className="text-warm-gray text-sm mt-1">{orderDetail.template.name} — {orderDetail.customer.name}</p>
        </div>
        <Link href={`/preview/${orderDetail.template.slug}`} className="btn-gold-outline px-5 py-2.5 rounded-full text-xs font-semibold inline-flex items-center gap-2">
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
              <div><span className="text-[10px] text-gold uppercase tracking-wider font-semibold">Name</span><p className="text-sm text-charcoal mt-1">{orderDetail.customer.name}</p></div>
              <div><span className="text-[10px] text-gold uppercase tracking-wider font-semibold">Email</span><p className="text-sm text-charcoal mt-1">{orderDetail.customer.email}</p></div>
              <div><span className="text-[10px] text-gold uppercase tracking-wider font-semibold">Phone</span><p className="text-sm text-charcoal mt-1">{orderDetail.customer.phone}</p></div>
            </div>
          </div>

          {/* Wedding Details */}
          <div className="bg-warm-white rounded-xl border border-gold/10 p-6">
            <h3 className="font-semibold text-charcoal flex items-center gap-2 mb-4">
              <Calendar className="w-4 h-4 text-gold" /> Wedding Details
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
              <div><span className="text-[10px] text-gold uppercase tracking-wider font-semibold">Bride</span><p className="text-sm text-charcoal mt-1">{orderDetail.weddingDetails.brideName}</p></div>
              <div><span className="text-[10px] text-gold uppercase tracking-wider font-semibold">Groom</span><p className="text-sm text-charcoal mt-1">{orderDetail.weddingDetails.groomName}</p></div>
              <div><span className="text-[10px] text-gold uppercase tracking-wider font-semibold">Date</span><p className="text-sm text-charcoal mt-1">{orderDetail.weddingDetails.weddingDate}</p></div>
              <div><span className="text-[10px] text-gold uppercase tracking-wider font-semibold">Venue</span><p className="text-sm text-charcoal mt-1">{orderDetail.weddingDetails.venue}, {orderDetail.weddingDetails.venueCity}</p></div>
            </div>

            <h4 className="text-xs font-semibold text-charcoal mb-2 mt-4">Events</h4>
            <div className="space-y-2">
              {orderDetail.weddingDetails.events.map((event, i) => (
                <div key={i} className="bg-cream/40 rounded-lg p-3 flex items-center justify-between text-sm">
                  <span className="font-medium text-charcoal">{event.name}</span>
                  <span className="text-warm-gray">{event.date} at {event.time} — {event.venue}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Uploaded Files */}
          <div className="bg-warm-white rounded-xl border border-gold/10 p-6">
            <h3 className="font-semibold text-charcoal flex items-center gap-2 mb-4">
              <Image className="w-4 h-4 text-gold" /> Uploaded Files
            </h3>
            <div className="space-y-2">
              {orderDetail.uploads.map((file, i) => (
                <div key={i} className="flex items-center justify-between bg-cream/40 rounded-lg p-3">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded bg-gold/10 flex items-center justify-center">
                      <Image className="w-4 h-4 text-gold" />
                    </div>
                    <div>
                      <p className="text-sm text-charcoal">{file.name}</p>
                      <p className="text-xs text-warm-gray">{file.size}</p>
                    </div>
                  </div>
                  <button className="text-gold hover:text-gold-dark">
                    <Download className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>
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
            <button className="w-full btn-gold py-2.5 rounded-lg text-xs font-semibold flex items-center justify-center gap-2">
              <Save className="w-3.5 h-3.5" /> Update Status
            </button>
          </div>

          {/* Payment */}
          <div className="bg-warm-white rounded-xl border border-gold/10 p-6">
            <h3 className="font-semibold text-charcoal mb-4">Payment</h3>
            <div className="space-y-3">
              <div className="flex justify-between text-sm"><span className="text-warm-gray">Amount</span><span className="text-charcoal font-medium">₹{orderDetail.amount}</span></div>
              <div className="flex justify-between text-sm"><span className="text-warm-gray">Status</span><span className="text-emerald-600 font-medium capitalize">{orderDetail.paymentStatus}</span></div>
              <div className="flex justify-between text-sm"><span className="text-warm-gray">Date</span><span className="text-charcoal">{orderDetail.createdAt}</span></div>
            </div>
          </div>

          {/* Admin Notes */}
          <div className="bg-warm-white rounded-xl border border-gold/10 p-6">
            <h3 className="font-semibold text-charcoal mb-4">Admin Notes</h3>
            <textarea
              value={note}
              onChange={(e) => setNote(e.target.value)}
              placeholder="Add a note..."
              className="w-full px-3 py-2.5 rounded-lg border border-gold/15 text-sm text-charcoal bg-warm-white h-24 resize-none mb-3"
            />
            <button className="w-full btn-gold-outline py-2 rounded-lg text-xs font-semibold">
              Save Note
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
