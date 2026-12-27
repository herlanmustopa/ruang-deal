import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { Header } from "@/components/header";
import { Toast } from "@/components/toast";
import { preferenceScript } from "@/lib/preferences";
import { shell } from "@/lib/ui";
import "./globals.css";

const inter = localFont({
  src: [
    { path: "../assets/fonts/text.woff", weight: "400", style: "normal" },
    { path: "../assets/fonts/bold.woff", weight: "700", style: "normal" },
  ],
  variable: "--font-inter",
  display: "swap",
});

const fraunces = localFont({
  src: [{ path: "../assets/fonts/display.woff", weight: "700", style: "normal" }],
  variable: "--font-fraunces",
  display: "swap",
});

export const metadata: Metadata = {
  title: { default: "Ruang Deal — Peluang investasi", template: "%s · Ruang Deal" },
  description:
    "Prototipe portal investor Ruang Deal: bandingkan enam peluang properti fiktif, tinjau kesiapan transaksi, dan uji tiga skenario arus kas.",
  robots: { index: false, follow: false },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#f7f9fc",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="id" className={`${inter.variable} ${fraunces.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: preferenceScript }} />
      </head>
      <body>
        <a
          href="#main"
          className="absolute -top-[150px] left-3 z-10 bg-paper p-[10px] focus:top-[10px]"
        >
          Lewati navigasi
        </a>
        <Header />
        <main id="main" tabIndex={-1} className={shell}>
          {children}
        </main>
        <Toast />
      </body>
    </html>
  );
}
