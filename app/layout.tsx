import type { Metadata } from "next";
import "./globals.css";
import { SiteHeader, SiteFooter } from "./site-chrome";

export const metadata: Metadata = {
  title: "Taatsu | Japanese Baked Tarts",
  description:
    "Taatsu bakes Japanese-style tarts with a crumbly shell and creamy centre. Visit one of our 3 stores, get delivery from 15 outlets across Mumbai, Thane and Pune, or browse the menu online.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full flex flex-col">
        <SiteHeader />
        <main className="flex-1">{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
