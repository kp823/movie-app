import "./globals.css";
import React, { Suspense } from "react";
import { ReactQueryProvider } from "@/lib/query-client";
import NavbarWrapper from "@/components/NavbarWrapper";

export const metadata = {
  title: "🎬 Movie Explorer",
  description: "Discover, search, and explore movies powered by the OMDb API.",
  icons: {
    icon: "/favicon.ico",
  },
  openGraph: {
    title: "Movie Explorer",
    description: "Browse and discover movies effortlessly.",
    url: "https://yourdomain.com", // optional: replace with your deployed site
    siteName: "Movie Explorer",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Movie Explorer Preview",
      },
    ],
    locale: "en_US",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  readonly children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-gray-900 text-white min-h-screen flex flex-col">
        <ReactQueryProvider>
          <Suspense fallback={null}>
            <NavbarWrapper />
          </Suspense>
          <main className="flex-1 container mx-auto px-4 py-6">
            {children}
          </main>
          <footer className="text-center text-sm text-gray-500 py-4 border-t border-gray-800">
            © {new Date().getFullYear()} Movie Explorer. All rights reserved.
          </footer>
        </ReactQueryProvider>
      </body>
    </html>
  );
}