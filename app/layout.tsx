import "./css/style.css";
import "./animations.css";

import { Inter } from "next/font/google";
import type { Metadata } from "next";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Prolync - Empowering Education Through Digital Innovation",
  description: "Prolync is building the next-generation workspace for education — connecting students, colleges, and universities in one unified digital ecosystem.",
  keywords: [
    "education technology",
    "edtech",
    "learning management system",
    "student workspace",
    "college management",
    "university software",
    "ERP for education",
    "digital education platform",
  ],
  authors: [{ name: "Prolync" }],
  creator: "Prolync",
  publisher: "Prolync",
  metadataBase: new URL("https://prolync.com"),
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://prolync.com",
    title: "Prolync - Empowering Education Through Digital Innovation",
    description: "Prolync is building the next-generation workspace for education — connecting students, colleges, and universities in one unified digital ecosystem.",
    siteName: "Prolync",
    images: [
      {
        url: "/images/Prolync.png",
        width: 1200,
        height: 630,
        alt: "Prolync - Next-Generation Workspace for Education",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Prolync - Empowering Education Through Digital Innovation",
    description: "Building the next-generation workspace for education — connecting students, colleges, and universities in one unified digital ecosystem.",
    images: ["/images/Prolync.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  icons: {
    icon: "/images/Favicon.png",
    shortcut: "/images/Favicon.png",
    apple: "/images/Favicon.png",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <body
        className={`${inter.variable} bg-gray-50 font-inter tracking-tight text-gray-900 antialiased`}
      >
        {/* Skip to main content link for keyboard navigation */}
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-blue-600 focus:px-4 focus:py-2 focus:text-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
        >
          Skip to main content
        </a>
        <div className="flex min-h-screen flex-col overflow-hidden supports-[overflow:clip]:overflow-clip">
          {children}
        </div>
      </body>
    </html>
  );
}
