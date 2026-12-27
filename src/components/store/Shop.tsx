"use client";

import { useEffect, useState } from "react";
import DesignCard, { type CardDesign } from "./DesignCard";

const KINDS = ["Hindu", "Royal", "Floral", "Nature", "Classic", "Modern"];

export default function Shop({ designs }: { designs: CardDesign[] }) {
  // Only kinds that hold a real choice
  const kinds = ["All", ...KINDS.filter((k) => designs.filter((d) => d.categories.includes(k)).length > 1)];
  const [kind, setKind] = useState("All");
  const [sort, setSort] = useState("featured");

  useEffect(() => {
    const wanted = new URLSearchParams(window.location.search).get("collection")?.toLowerCase();
    const match = kinds.find((k) => k.toLowerCase() === wanted);
    // eslint-disable-next-line react-hooks/set-state-in-effect
    if (match) setKind(match);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const pick = (k: string) => {
    setKind(k);
    window.history.replaceState(null, "", k === "All" ? "/templates" : `/templates?collection=${k.toLowerCase()}`);
  };
  const shown = designs.filter((d) => kind === "All" || d.categories.includes(kind));
  if (sort !== "featured") shown.sort((a, b) => (sort === "low" ? a.price - b.price : b.price - a.price));

  return (
    <section className="st-page">
      <div className="st-wrap">
        <h1>All designs</h1>
        <p className="st-lead">Open any design and type your names. You pay only when you like what you see.</p>
        <div className="st-bar">
          <div className="st-chips" role="group" aria-label="Type of design">
            {kinds.map((k) => <button key={k} type="button" aria-pressed={k === kind} onClick={() => pick(k)}>{k}</button>)}
          </div>
          <label className="st-sort">Sort
            <select value={sort} onChange={(e) => setSort(e.target.value)}>
              <option value="featured">Featured first</option>
              <option value="low">Price, low to high</option>
              <option value="high">Price, high to low</option>
            </select>
          </label>
        </div>
        <p className="mt-4 text-muted-foreground" aria-live="polite">{shown.length} {shown.length === 1 ? "design" : "designs"}</p>
        <div className="st-grid" style={{ marginTop: 16 }}>{shown.map((d) => <DesignCard key={d.slug} design={d} />)}</div>
      </div>
    </section>
  );
}
