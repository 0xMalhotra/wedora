"use client";

import Link from "next/link";
import { Package, IndianRupee, Clock, CheckCircle, ArrowRight } from "lucide-react";

// Demo data
const stats = [
  { label: "Total Orders", value: "24", icon: Package, color: "bg-blue-50 text-blue-600" },
  { label: "Revenue", value: "₹52,476", icon: IndianRupee, color: "bg-emerald-50 text-emerald-600" },
  { label: "Pending", value: "5", icon: Clock, color: "bg-amber-50 text-amber-600" },
  { label: "Completed", value: "18", icon: CheckCircle, color: "bg-purple-50 text-purple-600" },
];

const recentOrders = [
  { id: "PI-2026-001", customer: "Priya Sharma", template: "Royal Udaivilas", status: "awaiting_details", amount: 2999, date: "Jun 6" },
  { id: "PI-2026-002", customer: "Ananya Gupta", template: "Floral Elegance", status: "in_progress", amount: 1999, date: "Jun 5" },
  { id: "PI-2026-003", customer: "Meera Patel", template: "Modern Minimal", status: "completed", amount: 1499, date: "Jun 4" },
  { id: "PI-2026-004", customer: "Sneha Kapoor", template: "Royal Udaivilas", status: "information_received", amount: 2999, date: "Jun 3" },
];

const statusColors: Record<string, string> = {
  awaiting_details: "text-blue-600 bg-blue-50",
  information_received: "text-indigo-600 bg-indigo-50",
  in_progress: "text-purple-600 bg-purple-50",
  completed: "text-emerald-600 bg-emerald-50",
};

const statusLabels: Record<string, string> = {
  awaiting_details: "Awaiting Details",
  information_received: "Info Received",
  in_progress: "In Progress",
  completed: "Completed",
};

export default function AdminDashboard() {
  return (
    <div className="p-6 md:p-8">
      <div className="mb-8">
        <h1 className="text-2xl font-semibold text-charcoal">Dashboard</h1>
        <p className="text-warm-gray text-sm mt-1">Overview of your wedding invitation business</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {stats.map((stat) => (
          <div key={stat.label} className="bg-warm-white rounded-xl border border-gold/10 p-5">
            <div className={`w-10 h-10 rounded-lg ${stat.color} flex items-center justify-center mb-3`}>
              <stat.icon className="w-5 h-5" />
            </div>
            <p className="text-2xl font-semibold text-charcoal">{stat.value}</p>
            <p className="text-warm-gray text-xs mt-1">{stat.label}</p>
          </div>
        ))}
      </div>

      {/* Recent Orders */}
      <div className="bg-warm-white rounded-xl border border-gold/10 overflow-hidden">
        <div className="p-5 border-b border-gold/10 flex items-center justify-between">
          <h2 className="font-semibold text-charcoal">Recent Orders</h2>
          <Link href="/admin/orders" className="text-gold text-sm font-medium flex items-center gap-1 hover:underline">
            View All <ArrowRight className="w-3 h-3" />
          </Link>
        </div>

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
              </tr>
            </thead>
            <tbody>
              {recentOrders.map((order) => (
                <tr key={order.id} className="border-b border-gold/5 hover:bg-cream/30 transition-colors">
                  <td className="px-5 py-4 text-sm font-mono text-charcoal">{order.id}</td>
                  <td className="px-5 py-4 text-sm text-charcoal">{order.customer}</td>
                  <td className="px-5 py-4 text-sm text-warm-gray">{order.template}</td>
                  <td className="px-5 py-4">
                    <span className={`inline-flex px-2.5 py-1 rounded-full text-[10px] font-semibold ${statusColors[order.status] || "bg-gray-50 text-gray-600"}`}>
                      {statusLabels[order.status] || order.status}
                    </span>
                  </td>
                  <td className="px-5 py-4 text-sm text-charcoal">₹{order.amount}</td>
                  <td className="px-5 py-4 text-sm text-warm-gray">{order.date}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
