import type { Metadata } from "next";
import "./globals.css";

import { Navbar } from "./components/Navbar";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Mon app",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="fr" className="h-full antialiased">
      <body className="min-h-full flex flex-col">
        <Navbar />
        <main>{children}</main>
      </body>
    </html>
  );
}
