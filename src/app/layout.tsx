import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import FaultyTerminal from "@/components/faulty-terminal";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "MagicPro",
  description: "Generate websites and applications with AI",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <iframe
          src="/terminal-bg"
          className="fixed top-0 left-0 w-screen h-screen -z-50 border-0 pointer-events-none transition-opacity duration-500"
          style={{ opacity: 'var(--bg-opacity, 1)' }}
          title="Terminal Background"
        />
        <div className="relative z-0">
          {children}
        </div>
      </body>
    </html>
  );
}
