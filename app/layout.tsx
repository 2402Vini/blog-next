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
  title: "📝 DevBlog",
  description: "Um blog simples sobre desenvolvimento com Next.js",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-br">
      <body className="bg-gray-50 text-gray-900">
        <header className="border-b bg-white">
          <div className="max-w-4xl mx-auto px-6 py-4 flex justify-between items-center">
            <h1 className="text-xl font-bold">📝 DevBlog</h1>
            <span className="text-sm text-gray-500">Next.js 16</span>
          </div>
        </header>

        <main className="max-w-3xl mx-auto px-6 py-10">
          {children}
        </main>

        <footer className="border-t mt-10">
          <div className="max-w-4xl mx-auto px-6 py-4 text-sm text-gray-500">
            © 2026 - Feito por você 😎
          </div>
        </footer>
      </body>
    </html>
  );
}