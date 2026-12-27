"use client";

import { useEffect, useState } from "react";
import { STEPS, type Step } from "@/lib/track";

const LABELS: Record<Step, string> = { visit: "Visited", names: "Typed names", editor: "Opened editor", shared: "Shared a preview", checkout: "Reached checkout", pay: "Started paying", paid: "Paid" };
type Row = { source: string; step: Step; visitors: number };

/** How far visitors get, and which link or post brought them. */
export default function VisitorsPage() {
  const [days, setDays] = useState(7);
  const [rows, setRows] = useState<Row[] | null>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    let live = true;
    fetch(`/api/admin/visitors?days=${days}`)
      .then((r) => (r.ok ? r.json() : Promise.reject(new Error())))
      .then((d) => { if (live) { setRows(d.rows); setFailed(false); } })
      .catch(() => { if (live) setFailed(true); });
    return () => { live = false; };
  }, [days]);

  const of = (step: Step, source?: string) => (rows ?? []).filter((r) => r.step === step && (!source || r.source === source)).reduce((n, r) => n + Number(r.visitors), 0);
  const sources = [...new Set((rows ?? []).map((r) => r.source))].sort((a, b) => of("visit", b) - of("visit", a));
  const all = of("visit");

  return (
    <div className="p-6 md:p-8">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <h1 className="text-3xl">Visitors</h1>
        <label className="flex items-center gap-2">Show
          <select value={days} onChange={(e) => setDays(+e.target.value)} className="h-11 rounded-lg border border-input bg-background px-3">
            <option value={1}>last 24 hours</option><option value={7}>last 7 days</option><option value={30}>last 30 days</option>
          </select>
        </label>
      </div>
      {failed && <p role="alert" className="st-alert bad mt-6">Visitors could not be loaded. Refresh the page to try again.</p>}
      {rows && !rows.length && <p className="mt-6">No visitors counted in this time.</p>}
      {rows && rows.length > 0 && (
        <>
          <ol className="st-panel mt-6 grid gap-3">
            {STEPS.map((s) => (
              <li key={s} className="grid grid-cols-[9.500rem_1fr_3rem] items-center gap-3">
                <span>{LABELS[s]}</span>
                <span className="h-5 rounded bg-muted"><span className="block h-full rounded bg-primary" style={{ width: `${all ? Math.min(100, (of(s) / all) * 100) : 0}%` }} /></span>
                <b className="text-right tabular-nums">{of(s)}</b>
              </li>
            ))}
          </ol>
          <div className="st-panel mt-6 overflow-x-auto">
            <table className="w-full min-w-[640px] text-left">
              <thead><tr>{["Came from", ...STEPS.map((s) => LABELS[s])].map((h) => <th key={h} className="p-2 font-semibold">{h}</th>)}</tr></thead>
              <tbody>{sources.map((src) => <tr key={src} className="border-t border-border"><td className="p-2 font-semibold">{src}</td>{STEPS.map((s) => <td key={s} className="p-2 tabular-nums">{of(s, src)}</td>)}</tr>)}</tbody>
            </table>
          </div>
          <p className="mt-4 max-w-[70ch] text-muted-foreground">Add ?utm_source=name to a link to see it here by name, for example /try?utm_source=reel-horn. A visitor is counted once per visit.</p>
        </>
      )}
    </div>
  );
}
