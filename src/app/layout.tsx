import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "VAREL — Nature, thoughtfully selected",
  description: "Discover thoughtfully sourced dry fruits and farm-fresh foods from VAREL.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}