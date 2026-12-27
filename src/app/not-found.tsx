import Link from "next/link";

export default function NotFound() {
  return (
    <div style={{ minHeight: "100svh", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 14, padding: 24, textAlign: "center", fontFamily: "system-ui, sans-serif", color: "#2b0f22", background: "#fbf3f7" }}>
      <h1 style={{ fontSize: 30, fontWeight: 700 }}>We can&apos;t find that page</h1>
      <p style={{ maxWidth: "34ch", fontSize: 18 }}>If you were opening an invitation, check that the whole link was copied.</p>
      <Link href="/" style={{ background: "#c4145a", color: "#fff", fontWeight: 700, padding: "14px 24px", borderRadius: 12 }}>Go to Wedora</Link>
    </div>
  );
}
