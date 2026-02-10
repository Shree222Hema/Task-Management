import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/navbar";
import { Toaster } from "@/components/ui/sonner";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Hemashree Tasks | Management System",
  description: "Advanced Task Management System for high-performance teams.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="antialiased">
      <body className={`${inter.className} min-h-screen bg-slate-950 text-slate-50 selection:bg-primary/30`}>
        <Navbar />
        {/* Premium Background Layer */}
        <div className="fixed inset-0 -z-10 h-full w-full bg-[#020617]">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,_var(--color-primary)_0%,_transparent_50%)] opacity-10" />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_0%_100%,_var(--color-primary)_0%,_transparent_50%)] opacity-5" />
          <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff05_1px,transparent_1px),linear-gradient(to_bottom,#ffffff05_1px,transparent_1px)] bg-[size:24px_24px]" />
        </div>
        <main className="relative pt-16">
          {children}
        </main>
        <Toaster position="top-right" closeButton richColors />
      </body>
    </html>
  );
}
