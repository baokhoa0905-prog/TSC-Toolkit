import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin", "vietnamese"] });

export const metadata: Metadata = {
  title: "TSC Startup Toolkit — Product Proposal & Feasibility Workspace",
  description:
    "Full 10-module product development, financial modeling, market intelligence, and BOD feasibility workspace for The Student Council (TSC).",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="vi">
      <body className={`${inter.className} antialiased`}>{children}</body>
    </html>
  );
}
