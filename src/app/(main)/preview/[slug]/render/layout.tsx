import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Template Preview",
  robots: "noindex, nofollow",
};

export default function RenderLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div className="render-frame" style={{ margin: 0, padding: 0 }}>
      {children}
    </div>
  );
}
