import type { Metadata } from "next";
import { Playfair_Display } from "next/font/google";
import "./globals.css";
import { Toaster } from 'react-hot-toast'

const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["600", "700"],
  variable: "--font-playfair",
  display: "swap",
});

export const metadata: Metadata = {
  title: "markitup - Elegant Bookmark Manager",
  description: "A beautiful noir-themed bookmark manager with real-time sync and auto-title fetching",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${playfair.variable} antialiased`}>
        {children}
        <Toaster
          position="top-center"
          toastOptions={{
            duration: 3000,
            style: {
              background: 'rgba(26, 26, 26, 0.95)',
              color: '#e5e5e5',
              border: '1px solid #2a2a2a',
              borderRadius: '8px',
              padding: '16px 20px',
              boxShadow: '0 4px 16px rgba(0,0,0,0.5)',
              backdropFilter: 'blur(8px)',
              width: 'fit-content',
              maxWidth: '90vw',
              whiteSpace: 'nowrap',
            },
            success: {
              iconTheme: {
                primary: '#60a5fa',
                secondary: 'rgba(96, 165, 250, 0.1)',
              },
              style: {
                background: 'rgba(96, 165, 250, 0.1)',
                borderLeft: '3px solid #60a5fa',
                color: '#93c5fd',
              },
            },
            error: {
              iconTheme: {
                primary: '#dc2626',
                secondary: 'rgba(220, 38, 38, 0.1)',
              },
              style: {
                background: 'rgba(220, 38, 38, 0.1)',
                borderLeft: '3px solid #dc2626',
                color: '#fca5a5',
              },
            },
          }}
        />
      </body>
    </html>
  );
}
