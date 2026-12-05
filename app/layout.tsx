import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Nexlevr Link-in-Bio",
  description: "Every Nexlevr link in one place.",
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