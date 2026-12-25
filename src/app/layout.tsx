import type { Metadata } from "next";
import { Bricolage_Grotesque, Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { profile, siteUrl } from "@/data/content";
import Providers from "@/components/Providers";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin", "latin-ext"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin", "latin-ext"],
});

// Başlık yazı tipi. latin-ext: ş, ğ, ı, İ harfleri için gerekli.
const bricolage = Bricolage_Grotesque({
  variable: "--font-bricolage",
  subsets: ["latin", "latin-ext"],
});

export const metadata: Metadata = {
  // metadataBase: og:image gibi göreli adresleri mutlak URL'e çevirir.
  metadataBase: new URL(siteUrl),
  title: `${profile.name} — ${profile.headline}`,
  description: profile.summary,
  openGraph: {
    title: `${profile.name} — ${profile.tagline}`,
    description: profile.summary,
    type: "website",
    locale: "tr_TR",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    // suppressHydrationWarning: next-themes <html>'e .dark sınıfını
    // tarayıcıda ekliyor, bu da sunucu çıktısıyla küçük bir fark yaratıyor.
    // Bu uyarıyı yalnızca burada susturmak next-themes'in önerdiği yöntem.
    <html
      lang="tr"
      suppressHydrationWarning
      className={`${geistSans.variable} ${geistMono.variable} ${bricolage.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-ink text-fg">
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
