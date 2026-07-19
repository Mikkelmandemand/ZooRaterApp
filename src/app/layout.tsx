import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Link from "next/link";
import "./globals.css";
import { getCurrentUser } from "@/lib/current-user";
import { switchUser } from "@/lib/actions";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Zoo Rater 🦒",
  description: "Bedøm alle Danmarks zoologiske haver, ét besøg ad gangen.",
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const user = await getCurrentUser();

  return (
    <html
      lang="da"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-amber-50 text-stone-900">
        <header className="border-b-4 border-stone-900 bg-white">
          <div className="mx-auto flex max-w-4xl items-center justify-between px-4 py-3">
            <Link href="/" className="text-xl font-black tracking-tight">
              🦒 Zoo Rater
            </Link>
            {user && (
              <nav className="flex items-center gap-4 text-sm font-medium">
                <Link href="/" className="hover:underline">
                  Oversigt
                </Link>
                <Link href="/me" className="hover:underline">
                  Mine bedømmelser
                </Link>
                <form action={switchUser}>
                  <button
                    type="submit"
                    className="flex items-center gap-1 rounded-full border-2 border-stone-900 px-3 py-1 hover:bg-amber-100"
                  >
                    <span>{user.emoji}</span>
                    <span>{user.name}</span>
                  </button>
                </form>
              </nav>
            )}
          </div>
        </header>
        <main className="mx-auto w-full max-w-4xl flex-1 px-4 py-8">
          {children}
        </main>
      </body>
    </html>
  );
}
