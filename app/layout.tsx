import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import AppMenu from "@/components/custom/app-menu";
import SEOImprovement from "@/components/custom/seo-improvement";
import { Toaster } from "@/components/ui/sonner";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Giridhar Nair - Portfolio",
  description:
    "Software Engineer - Javascript, Typescript, Python, Postgres, IndexedDB, FastAPI, Leadership/Mentorship",
  icons: {
    icon: "/favicon-32x32.png",
    apple: "/apple-touch-icon.png",
    shortcut: "/favicon.ico",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased h-screen w-screen flex flex-col`}
      >
        <SEOImprovement text="Software Engineer with over 9 years of experience, building full stack software end to end using Typescript, React, FastAPI (Python), Postgres. Has experience leading a team" />
        <AppMenu />
        {children}
        <Toaster />
      </body>
    </html>
  );
}
