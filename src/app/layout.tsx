import type { Metadata } from "next";
import "./globals.css";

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
    <html lang="en">
      <body>
        {children}
      </body>
    </html>
  );
}
