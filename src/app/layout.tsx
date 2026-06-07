import type { Metadata } from "next";
import { Halant } from "next/font/google";
import { Inter } from "next/font/google";
import "./globals.css";
import "@/lib/gsap-setup";
import { ServiceWrapper } from "@/components/ServiceWrapper";
import Tag from "@/tag/Tag";
import { getVisualEditScript } from "@/utils/visual-edit-script";
import { Manrope } from "next/font/google";



export const metadata: Metadata = {
  title: 'Snafo\'s | Crafted Cravings, Shared Moments',
  description: 'Experience premium burgers, loaded fries, handcrafted shakes, and unforgettable evenings at Snafo\'s in Sialkot. Your ultimate social food destination.',
  keywords: ["Snafo's, burgers Sialkot, loaded fries, shakes, mocktails, fast food, premium restaurant, late night dining, Sialkot food, hangout spot"],
  openGraph: {
    "title": "Snafo's | Crafted Cravings, Shared Moments",
    "description": "Experience premium burgers, loaded fries, handcrafted shakes, and unforgettable evenings at Snafo's in Sialkot. Your ultimate social food destination.",
    "url": "https://www.snafos.com",
    "siteName": "Snafo's",
    "images": [
      {
        "url": "http://img.b2bpic.net/free-photo/juicy-bacon-cheeseburger_23-2151950563.jpg",
        "alt": "Snafo's hero video - burgers, fries, shakes"
      }
    ],
    "type": "website"
  },
  twitter: {
    "card": "summary_large_image",
    "title": "Snafo's | Crafted Cravings, Shared Moments",
    "description": "Experience premium burgers, loaded fries, handcrafted shakes, and unforgettable evenings at Snafo's in Sialkot. Your ultimate social food destination.",
    "images": [
      "http://img.b2bpic.net/free-photo/juicy-bacon-cheeseburger_23-2151950563.jpg"
    ]
  },
  robots: {
    "index": true,
    "follow": true
  },
};

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
});

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <ServiceWrapper>
        <body className={`${manrope.variable} antialiased`}>
          <Tag />
          {children}
          <script
              dangerouslySetInnerHTML={{
                  __html: `${getVisualEditScript()}`
              }}
          />
        </body>
      </ServiceWrapper>
    </html>
  );
}
