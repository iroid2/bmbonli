import type React from "react";
import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { Gaegu } from "next/font/google";
import "./globals.css";
import { cn } from "@/lib/utils";
import { Toaster } from "sonner";
import BottomNav from "@/components/layout/bottom-nav";
import { AuthProvider } from "@/components/auth/auth-provider";
import { SignUpPrompt } from "@/components/auth/SignUpPrompt";

const fontSans = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
});

const fontHandwritten = Gaegu({
  subsets: ["latin"],
  weight: ["400", "700"],
  variable: "--font-handwritten",
});

export const metadata: Metadata = {
  title: "Beyond My Desk",
  description: "Discover the best public places to work and study.",
  generator: "v0.dev",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={cn(
          "min-h-screen bg-background font-sans antialiased pb-20", // Added padding-bottom
          fontSans.variable,
          fontHandwritten.variable
        )}
      >
        <AuthProvider>
          <main>
            {children}
            <SignUpPrompt />
          </main>
          <BottomNav />
          <Toaster richColors position="top-center" />
        </AuthProvider>
      </body>
    </html>
  );
}
