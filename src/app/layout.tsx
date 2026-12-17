import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";

const openRunde = localFont({
  src: [
    { path: "../fonts/OpenRunde-400.woff2", weight: "400" },
    { path: "../fonts/OpenRunde-600.woff2", weight: "600" },
  ],
  display: "swap",
  variable: "--font-open-runde",
});

const title = "Idey: know who came in, when, and what they did";
const description =
  "Check-ins with proof for schools, estates and facilities. Pilot programme now open in Lagos.";

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000"),
  title,
  description,
  openGraph: { title, description, siteName: "Idey", type: "website", locale: "en_NG", url: "/" },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = { themeColor: "#ffffff" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-NG" className={openRunde.variable}>
      <body>
        {children}
      </body>
    </html>
  );
}
