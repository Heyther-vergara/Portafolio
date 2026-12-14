import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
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
  title: "Heyther Vergara · Desarrollador web full stack",
  description:
    "Portafolio de Heyther Vergara, desarrollador web full stack en Colombia. Páginas y aplicaciones web seguras con Next.js, TypeScript y Supabase.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="es"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col bg-marino-950 font-sans text-slate-100">{children}</body>
    </html>
  );
}
