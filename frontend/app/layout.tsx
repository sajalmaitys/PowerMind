import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Smart Power Grid AI | Intelligent Energy Management Platform",
  description: "Enterprise-grade AI-powered electricity management platform for demand prediction, theft detection, and transformer health monitoring.",
  keywords: "smart grid, AI, electricity, power management, demand forecasting, transformer health",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="antialiased">{children}</body>
    </html>
  );
}
