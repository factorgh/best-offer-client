import type { Metadata } from "next";
import "./globals.css";
// Using system fonts to avoid Google Fonts network issues
const geistSans = {
  variable: "--font-geist-sans",
  fontFamily:
    'system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif',
};

const geistMono = {
  variable: "--font-geist-mono",
  fontFamily:
    'ui-monospace, SFMono-Regular, "SF Mono", Consolas, "Liberation Mono", Menlo, monospace',
};

import { AuthProvider } from "@/contexts/AuthContext";
import { CookieConsent, HelpModal } from "@/components/FeedbackModals";

export const metadata: Metadata = {
  title: "Best Offer Auction - Premium Salvage & Auction Vehicles",
  description:
    "Find your next vehicle at Best Offer Auction. Premium salvage and auction vehicles with transparent pricing, detailed inspections, and easy online bidding.",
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
        <AuthProvider>
          {children}
          <HelpModal />
          <CookieConsent />
        </AuthProvider>
      </body>
    </html>
  );
}
