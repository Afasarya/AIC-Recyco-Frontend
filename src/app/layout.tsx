import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { AuthProvider } from "@/components/providers/AuthProvider";
import { ThemeProvider } from "@/components/providers/ThemeProvider";

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-plus-jakarta-sans",
});

export const metadata: Metadata = {
  title: "Recyco - Smart Waste Management Platform",
  description: "Join the green revolution with Recyco. Smart waste management, recycling tracking, and environmental impact monitoring in one platform.",
  keywords: ["recycling", "waste management", "environment", "sustainability", "green technology"],
  authors: [{ name: "Recyco Team" }],
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#10b981" },
    { media: "(prefers-color-scheme: dark)", color: "#059669" },
  ],
  viewport: "width=device-width, initial-scale=1",
  robots: "index, follow",
  openGraph: {
    title: "Recyco - Smart Waste Management Platform",
    description: "Join the green revolution with Recyco. Smart waste management, recycling tracking, and environmental impact monitoring in one platform.",
    type: "website",
    locale: "en_US",
    siteName: "Recyco",
  },
  twitter: {
    card: "summary_large_image",
    title: "Recyco - Smart Waste Management Platform",
    description: "Join the green revolution with Recyco. Smart waste management, recycling tracking, and environmental impact monitoring in one platform.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="icon" href="/favicon.ico" />
        <meta name="theme-color" content="#10b981" />
      </head>
      <body className={`${plusJakartaSans.variable} font-sans antialiased`}>
        <ThemeProvider>
          <AuthProvider>
            {children}
          </AuthProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
