import type { Metadata } from "next";
import "@fontsource-variable/open-sans";
import "./globals.css";

export const metadata: Metadata = {
  title: "Plan je gratis energiescan | Gijs",
  description: "Plan zelf een moment voor je gratis energiescan bij je thuis.",
  robots: { index: false, follow: false },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="nl">
      <body>{children}</body>
    </html>
  );
}
