import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "TSC Startup Toolkit — Product Proposal & Feasibility Workspace",
  description:
    "Centralized product development, financial modeling, and BOD feasibility toolkit for The Student Council (TSC).",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="vi">
      <body className="antialiased font-sans">{children}</body>
    </html>
  );
}
