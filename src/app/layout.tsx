import { ThemeProvider } from "@/components/theme-provider";
import { ThemeToggle } from "@/components/theme-toggle";
import { H1 } from "@/lib/typography";
import { cn } from "@/lib/utils";
import type { Metadata } from "next";
import { Kode_Mono } from 'next/font/google';
import "./globals.css";
import { LoginDialog } from "@/components/login-dialog";

const kodeMono = Kode_Mono({ subsets: ['latin'], weight: ['700'] })

export const metadata: Metadata = {
  title: "Better Events",
  description: "A better events page",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head />
      <body className="!p-2">
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          <nav className="flex items-center justify-between mb-4 flex-row">
            <H1 className={cn("text-left", kodeMono.className)}>Better Events</H1>
            <div className="flex gap-2 flex-row">
              <LoginDialog />
              <ThemeToggle />
            </div>
          </nav>
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
