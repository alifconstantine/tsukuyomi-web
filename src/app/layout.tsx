import type { Metadata, Viewport } from "next";
import {
  Hanken_Grotesk,
  JetBrains_Mono,
  Source_Serif_4,
} from "next/font/google";
import "./globals.css";

const hankenGrotesk = Hanken_Grotesk({
  variable: "--font-hanken",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const sourceSerif = Source_Serif_4({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#248AF7",
  colorScheme: "light",
};

export const metadata: Metadata = {
  metadataBase: new URL("https://github.com/alifconstantine/tsukuyomi-web"),
  title: "Tsukuyomi OS — CachyOS + Hyprland + Offline Windows & Android",
  description:
    "Custom Linux distribution built on CachyOS and Hyprland with Limine UKI, Snapper Btrfs snapshots, a 13-tab Dynamic Notch, Tsukuyomi Store, and offline WinBridge and DroidBridge runtimes.",
  openGraph: {
    title: "Tsukuyomi OS v1.0.0",
    description:
      "CachyOS + Hyprland desktop with Limine UKI, 13-tab Dynamic Notch, Tsukuyomi Store, and offline Windows (.exe/.msi) and Android (.apk) compatibility.",
    images: ["/images/desktop-preview-2k.webp"],
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${hankenGrotesk.variable} ${sourceSerif.variable} ${jetbrainsMono.variable}`}
    >
      <body className="min-h-screen bg-white text-[#111318] font-sans antialiased">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:rounded-lg focus:bg-[#111318] focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-white focus:ring-2 focus:ring-[#248AF7]"
        >
          Skip to main content
        </a>
        {children}
      </body>
    </html>
  );
}
