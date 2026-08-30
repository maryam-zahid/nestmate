import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "NestMate",
  description:
    "Manage shared expenses, chores, shopping, and household responsibilities.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}