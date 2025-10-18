import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "CODE JENGA",
  description: "Make it smaller. Keep it green.",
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

