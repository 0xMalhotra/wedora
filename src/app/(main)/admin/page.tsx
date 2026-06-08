"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Package, IndianRupee, Clock, CheckCircle, ArrowRight, Loader2 } from "lucide-react";
import { createClient } from "@/lib/supabase/client";
import { formatPrice } from "@/lib/utils";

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
  const [orders, setOrders] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const supabase = createClient();

  useEffect(() => {
    async function fetchAdminData() {
      try {
        // Since admin route is protected by middleware, we can just fetch all orders
        // In a real app, you might want server-side enforcement of admin roles
        const { data, error } = await supabase
          .from("orders")
          .select("*")
          .order("created_at", { ascending: false });

        if (error) throw error;
        setOrders(data || []);
      } catch (err) {
        console.error("Error fetching admin data:", err);
      } finally {
        setLoading(false);
      }
    }

    fetchAdminData();
  }, [supabase]);

  if (loading) {
    return (
      <div className="p-6 md:p-8 flex items-center justify-center min-h-[60vh]">
        <Loader2 className="w-8 h-8 text-gold animate-spin" />
      </div>
    );
  }

  // Calculate live stats
  const totalOrders = orders.length;
  const revenue = orders.filter(o => o.payment_status === 'paid').reduce((sum, o) => sum + (o.amount || 0), 0);
  const pendingOrders = orders.filter(o => ['awaiting_details', 'information_received', 'in_progress', 'revision_requested'].includes(o.order_status)).length;
  const completedOrders = orders.filter(o => o.order_status === 'completed').length;

  const liveStats = [
    { label: "Total Orders", value: totalOrders.toString(), icon: Package, color: "bg-blue-50 text-blue-600" },
    { label: "Revenue", value: formatPrice(revenue), icon: IndianRupee, color: "bg-emerald-50 text-emerald-600" },
    { label: "Pending", value: pendingOrders.toString(), icon: Clock, color: "bg-amber-50 text-amber-600" },
    { label: "Completed", value: completedOrders.toString(), icon: CheckCircle, color: "bg-purple-50 text-purple-600" },
  ];

  const recentOrdersFeed = orders.slice(0, 5);

  return (
    <div className="p-6 md:p-8">
      <div className="mb-8">
        <h1 className="text-2xl font-semibold text-charcoal">Dashboard</h1>
        <p className="text-warm-gray text-sm mt-1">Overview of your wedding invitation business</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {liveStats.map((stat) => (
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
              {recentOrdersFeed.length === 0 ? (
                <tr>
                  <td colSpan={6} className="px-5 py-8 text-center text-warm-gray text-sm">
                    No orders yet.
                  </td>
                </tr>
              ) : (
                recentOrdersFeed.map((order) => (
                  <tr key={order.id} className="border-b border-gold/5 hover:bg-cream/30 transition-colors">
                    <td className="px-5 py-4 text-sm font-mono text-charcoal">{order.id}</td>
                    <td className="px-5 py-4 text-sm text-charcoal">{order.customer_name || "Guest"}</td>
                    <td className="px-5 py-4 text-sm text-warm-gray">{order.template_name}</td>
                    <td className="px-5 py-4">
                      <span className={`inline-flex px-2.5 py-1 rounded-full text-[10px] font-semibold ${statusColors[order.order_status] || "bg-gray-50 text-gray-600"}`}>
                        {statusLabels[order.order_status] || order.order_status}
                      </span>
                    </td>
                    <td className="px-5 py-4 text-sm text-charcoal">{formatPrice(order.amount)}</td>
                    <td className="px-5 py-4 text-sm text-warm-gray">
                      {new Date(order.created_at).toLocaleDateString(undefined, { month: 'short', day: 'numeric' })}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
