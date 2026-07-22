import type { Metadata } from "next";
import { Inter, Manrope } from "next/font/google";
import "./globals.css";
import { auth } from "@/lib/auth";
import SessionProvider from "@/components/auth/SessionProvider";
import { CommandPalette } from "@/components/ui/CommandPalette";

const inter = Inter({ subsets: ["latin"], variable: '--font-inter' });
const manrope = Manrope({ subsets: ["latin"], variable: '--font-manrope' });

export const metadata: Metadata = {
  title: "Zaika-ai",
  description: "Smart culinary companion that reduces food waste by turning random leftovers into gourmet meals",
  // Updated Icons configuration
  icons: {
    icon: '/favicon.png',
    shortcut: '/favicon.png',
    apple: '/favicon.png',
  },
  // Google Search Console Verification
  verification: {
    google: "mk3o2lgavXTz12smdAaB0chv20Bnmyjy2GIUOJHMvX4",
  },
};

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const session = await auth();

  return (
    <html lang="en" suppressHydrationWarning>
      <head>
      </head>
      <body className={`${inter.variable} ${manrope.variable} font-sans bg-zaika-bg text-zaika-navy antialiased`} suppressHydrationWarning>
        <SessionProvider session={session}>
          {children}
          <CommandPalette />
        </SessionProvider>
      </body>
    </html>
  );
}