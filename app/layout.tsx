import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";

import { Toaster } from "sonner";

import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Digital Creative ID",
  description: "AI Studio Platform",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        {children}

        <Toaster
          position="top-right"
          richColors
          closeButton
          duration={2500}
          theme="dark"
          toastOptions={{
            classNames: {
              toast:
                "rounded-2xl border border-slate-700 bg-slate-900 text-white shadow-xl",
              title: "font-semibold",
              description: "text-slate-400",
            },
          }}
        />
      </body>
    </html>
  );
}
