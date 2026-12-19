import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "FindHerNow — Discover. Connect. Meet.",
  description: "An adult dating and profile discovery community for people 18 and over."
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
