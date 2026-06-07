"use client";

import { use } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { CheckCircle, ArrowRight, FileText } from "lucide-react";

export default function PaymentSuccessPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);

  return (
    <div className="min-h-screen bg-warm-white flex items-center justify-center px-4">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
        className="max-w-md w-full text-center"
      >
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
          className="w-20 h-20 mx-auto rounded-full bg-emerald-50 flex items-center justify-center mb-6"
        >
          <CheckCircle className="w-10 h-10 text-emerald-500" />
        </motion.div>

        <h1 className="font-heading text-3xl font-semibold text-charcoal mb-3">Payment Successful!</h1>
        <p className="text-warm-gray text-base mb-2">Thank you for your order.</p>
        <p className="text-warm-gray text-sm mb-8">
          Order ID: <span className="font-mono text-charcoal">{id}</span>
        </p>

        <div className="bg-gold/5 border border-gold/15 rounded-xl p-6 mb-8 text-left">
          <h3 className="font-heading text-lg font-semibold text-charcoal mb-2">What&apos;s Next?</h3>
          <p className="text-warm-gray text-sm leading-relaxed">
            Please submit your wedding details — couple names, photos, events, and venue information.
            Our team will personalize your invitation and deliver it within the promised timeline.
          </p>
        </div>

        <div className="flex flex-col gap-3">
          <Link
            href={`/order/${id}/details`}
            className="btn-gold py-4 rounded-full text-sm font-semibold tracking-widest uppercase flex items-center justify-center gap-2"
          >
            <FileText className="w-4 h-4" />
            Submit Wedding Details
            <ArrowRight className="w-4 h-4" />
          </Link>
          <Link
            href="/dashboard"
            className="btn-gold-outline py-3 rounded-full text-sm font-semibold tracking-widest uppercase text-center"
          >
            Go to Dashboard
          </Link>
        </div>
      </motion.div>
    </div>
  );
}
