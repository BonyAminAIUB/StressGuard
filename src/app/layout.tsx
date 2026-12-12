import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "StressGuard — Workplace Stress Prevention & Job Role Intelligence",
  description:
    "Proactive workplace wellness platform combining real-time facial stress screening, strict face-only input validation, root-cause mapping, and smart job role alignment.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="min-h-screen bg-slate-50 text-slate-900 antialiased transition-colors duration-200 dark:bg-slate-950 dark:text-slate-100">
        {children}
      </body>
    </html>
  );
}
