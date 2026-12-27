"use client";

import { useState } from "react";
import { getActiveTemplates } from "@/templates/registry";
import { formatPrice } from "@/lib/utils";
import { Eye, ToggleLeft, ToggleRight, Edit } from "lucide-react";
import Link from "next/link";

export default function AdminTemplatesPage() {
  const templates = getActiveTemplates();
  const [activeStates, setActiveStates] = useState<Record<string, boolean>>(
    Object.fromEntries(templates.map((t) => [t.id, t.isActive]))
  );

  const toggleActive = (id: string) => {
    setActiveStates((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <div className="p-6 md:p-8">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-semibold text-foreground">Templates</h1>
          <p className="text-muted-foreground text-sm mt-1">Manage your wedding invitation designs</p>
        </div>
        <button className="st-btn px-5 py-2.5 rounded-full text-xs font-semibold tracking-widest uppercase">
          + Add Template
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {templates.map((template) => (
          <div key={template.id} className="bg-background rounded-xl border border-primary/10 overflow-hidden">
            {/* Thumbnail */}
            <div className="aspect-[3/2] flex items-center justify-center relative" style={{ background: template.themeGradient }}>
              <span className="font-heading text-3xl text-white/60 mix-blend-overlay">{template.name.charAt(0)}</span>
              <div className="absolute top-3 right-3">
                <button
                  onClick={() => toggleActive(template.id)}
                  className={`${activeStates[template.id] ? "text-emerald-500" : "text-muted-foreground/30"}`}
                  title={activeStates[template.id] ? "Active" : "Inactive"}
                >
                  {activeStates[template.id] ? <ToggleRight className="w-7 h-7" /> : <ToggleLeft className="w-7 h-7" />}
                </button>
              </div>
            </div>

            {/* Content */}
            <div className="p-5">
              <div className="flex items-center justify-between mb-2">
                <h3 className="font-semibold text-foreground">{template.name}</h3>
                <span className="text-sm font-semibold text-foreground">{formatPrice(template.price)}</span>
              </div>
              <p className="text-muted-foreground text-xs mb-4">{template.shortDescription}</p>

              <div className="flex items-center gap-2 text-xs text-muted-foreground mb-4">
                <span>{template.deliveryDays === 0 ? "Instant delivery" : `${template.deliveryDays} day delivery`}</span>
                <span>·</span>
                <span>{template.features.length} features</span>
                <span>·</span>
                <span className={activeStates[template.id] ? "text-emerald-600" : "text-red-500"}>
                  {activeStates[template.id] ? "Active" : "Inactive"}
                </span>
              </div>

              <div className="flex gap-2">
                <Link href={`/preview/${template.slug}`} className="flex-1 st-btn line py-2 rounded-lg text-xs font-semibold flex items-center justify-center gap-1">
                  <Eye className="w-3 h-3" /> Preview
                </Link>
                <button className="flex-1 st-btn py-2 rounded-lg text-xs font-semibold flex items-center justify-center gap-1">
                  <Edit className="w-3 h-3" /> Edit
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
