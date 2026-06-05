import type { Metadata } from "next";
import { Halant } from "next/font/google";
import { Inter } from "next/font/google";
import "./globals.css";
import "@/lib/gsap-setup";
import { ServiceWrapper } from "@/components/ServiceWrapper";
import Tag from "@/tag/Tag";
import { getVisualEditScript } from "@/utils/visual-edit-script";
import { DM_Sans } from "next/font/google";



export const metadata: Metadata = {
  title: 'Scale Your Business With Strategic Coaching | The Deep Creative Collective',
  description: 'We combine proven business frameworks with data-driven marketing to help ambitious leaders grow revenue and build sustainable systems. Unlock your business\'s full potential.',
  openGraph: {
    "title": "Scale Your Business With Strategic Coaching | The Deep Creative Collective",
    "description": "We combine proven business frameworks with data-driven marketing to help ambitious leaders grow revenue and build sustainable systems. Unlock your business's full potential.",
    "url": "https://www.youragency.com",
    "siteName": "The Deep Creative Collective",
    "images": [
      {
        "url": "http://img.b2bpic.net/free-photo/business-people-video-call-meeting_53876-20929.jpg",
        "alt": "Professional business meeting"
      }
    ],
    "type": "website"
  },
  twitter: {
    "card": "summary_large_image",
    "title": "Scale Your Business With Strategic Coaching | The Deep Creative Collective",
    "description": "We combine proven business frameworks with data-driven marketing to help ambitious leaders grow revenue and build sustainable systems. Unlock your business's full potential.",
    "images": [
      "http://img.b2bpic.net/free-photo/business-people-video-call-meeting_53876-20929.jpg"
    ]
  },
  robots: {
    "index": true,
    "follow": true
  },
};

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
});
const inter = Inter({
  variable: "--font-inter",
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
        <body className={`${dmSans.variable} ${inter.variable} antialiased`}>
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
