"use client";

import Link from "next/link";
import { Search, Filter, Eye, Download } from "lucide-react";
import { useState } from "react";

const allOrders = [
  { id: "PI-2026-001", customer: "Priya Sharma", email: "priya@example.com", template: "Royal Udaivilas", status: "awaiting_details", amount: 2999, date: "2026-06-06" },
  { id: "PI-2026-002", customer: "Ananya Gupta", email: "ananya@example.com", template: "Floral Elegance", status: "in_progress", amount: 1999, date: "2026-06-05" },
  { id: "PI-2026-003", customer: "Meera Patel", email: "meera@example.com", template: "Modern Minimal", status: "completed", amount: 1499, date: "2026-06-04" },
  { id: "PI-2026-004", customer: "Sneha Kapoor", email: "sneha@example.com", template: "Royal Udaivilas", status: "information_received", amount: 2999, date: "2026-06-03" },
  { id: "PI-2026-005", customer: "Riya Singh", email: "riya@example.com", template: "Floral Elegance", status: "completed", amount: 1999, date: "2026-06-02" },
];

const statusColors: Record<string, string> = {
  pending_payment: "text-amber-600 bg-amber-50",
  awaiting_details: "text-blue-600 bg-blue-50",
  information_received: "text-indigo-600 bg-indigo-50",
  in_progress: "text-purple-600 bg-purple-50",
  revision_requested: "text-orange-600 bg-orange-50",
  completed: "text-emerald-600 bg-emerald-50",
  cancelled: "text-red-600 bg-red-50",
};

const statusLabels: Record<string, string> = {
  pending_payment: "Pending Payment",
  awaiting_details: "Awaiting Details",
  information_received: "Info Received",
  in_progress: "In Progress",
  revision_requested: "Revision",
  completed: "Completed",
  cancelled: "Cancelled",
};

export default function AdminOrdersPage() {
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");

  const filtered = allOrders.filter((o) => {
    const matchSearch = o.customer.toLowerCase().includes(search.toLowerCase()) || o.id.toLowerCase().includes(search.toLowerCase());
    const matchStatus = statusFilter === "all" || o.status === statusFilter;
    return matchSearch && matchStatus;
  });

  return (
    <div className="p-6 md:p-8">
      <div className="mb-8">
        <h1 className="text-2xl font-semibold text-charcoal">Orders</h1>
        <p className="text-warm-gray text-sm mt-1">Manage all wedding invitation orders</p>
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-3 mb-6">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-warm-gray" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by name or order ID..."
            className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-gold/15 text-sm text-charcoal bg-warm-white focus:border-gold focus:ring-1 focus:ring-gold/20"
          />
        </div>
        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          className="px-4 py-2.5 rounded-xl border border-gold/15 text-sm text-charcoal bg-warm-white"
        >
          <option value="all">All Statuses</option>
          {Object.entries(statusLabels).map(([key, label]) => (
            <option key={key} value={key}>{label}</option>
          ))}
        </select>
      </div>

      {/* Orders table */}
      <div className="bg-warm-white rounded-xl border border-gold/10 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="text-left text-xs text-warm-gray uppercase tracking-wider border-b border-gold/5">
                <th className="px-5 py-3">Order ID</th>
                <th className="px-5 py-3">Customer</th>
                <th className="px-5 py-3">Design</th>
                <th className="px-5 py-3">Status</th>
                <th className="px-5 py-3">Amount</th>
                <th className="px-5 py-3">Date</th>
                <th className="px-5 py-3">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((order) => (
                <tr key={order.id} className="border-b border-gold/5 hover:bg-cream/30 transition-colors">
                  <td className="px-5 py-4 text-sm font-mono text-charcoal">{order.id}</td>
                  <td className="px-5 py-4">
                    <div>
                      <p className="text-sm text-charcoal">{order.customer}</p>
                      <p className="text-xs text-warm-gray">{order.email}</p>
                    </div>
                  </td>
                  <td className="px-5 py-4 text-sm text-warm-gray">{order.template}</td>
                  <td className="px-5 py-4">
                    <span className={`inline-flex px-2.5 py-1 rounded-full text-[10px] font-semibold ${statusColors[order.status] || "bg-gray-50 text-gray-600"}`}>
                      {statusLabels[order.status] || order.status}
                    </span>
                  </td>
                  <td className="px-5 py-4 text-sm text-charcoal font-medium">₹{order.amount}</td>
                  <td className="px-5 py-4 text-sm text-warm-gray">{order.date}</td>
                  <td className="px-5 py-4">
                    <Link href={`/admin/orders/${order.id}`} className="text-gold hover:text-gold-dark text-sm font-medium flex items-center gap-1">
                      <Eye className="w-3.5 h-3.5" /> View
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {filtered.length === 0 && (
          <div className="p-12 text-center text-warm-gray text-sm">No orders found matching your filters.</div>
        )}
      </div>
    </div>
  );
}
