import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "SPPP Keahlian | Persatuan Sukan Petanque Para Malaysia",
  description:
    "Sistem Pengurusan Keahlian Persatuan Sukan Petanque Para Malaysia - Permohonan ahli individu dan persatuan sukan.",
  icons: {
    icon: "/logo.png",
    apple: "/logo.png",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ms">
      <body>{children}</body>
    </html>
  );
}
