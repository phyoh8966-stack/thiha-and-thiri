import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://thiha-and-thiri.vercel.app"),
  title: "Kyaw Thiha & Thiri Mon - Wedding Invitation",
  description:
    "With the blessings of our families, we invite you to celebrate our wedding on February 8, 2027.",
  openGraph: {
    title: "Kyaw Thiha & Thiri Mon - Wedding Invitation",
    description:
      "With the blessings of our families, we invite you to celebrate our wedding on February 8, 2027.",
    url: "https://thiha-and-thiri.vercel.app",
    siteName: "Kyaw Thiha & Thiri Mon",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Kyaw Thiha & Thiri Mon Wedding Invitation",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Kyaw Thiha & Thiri Mon - Wedding Invitation",
    description:
      "With the blessings of our families, we invite you to celebrate our wedding on February 8, 2027.",
    images: ["/og-image.jpg"],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="antialiased selection:bg-amber-100">{children}</body>
    </html>
  );
}
