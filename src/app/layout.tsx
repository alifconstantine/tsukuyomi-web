import type { Metadata, Viewport } from "next";
import { Hanken_Grotesk, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const hankenGrotesk = Hanken_Grotesk({
  variable: "--font-hanken",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#09090B",
  colorScheme: "dark",
};

export const metadata: Metadata = {
  title: "Tsukuyomi OS — CachyOS + Hyprland + Offline Windows & Android",
  description:
    "Custom Linux distribution built on CachyOS and Hyprland with Limine UKI, Snapper Btrfs snapshots, a 13-tab Dynamic Notch, Bubble Tea v2 TUI installer, and offline WinBridge and DroidBridge runtimes.",
  openGraph: {
    title: "Tsukuyomi OS v1.0.0",
    description:
      "CachyOS + Hyprland desktop with Limine UKI, 13-tab Dynamic Notch, and offline Windows (.exe/.msi) and Android (.apk) compatibility.",
    images: ["/images/desktop-preview.jpg"],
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
      className={`${hankenGrotesk.variable} ${jetbrainsMono.variable} dark`}
    >
      <body className="min-h-screen bg-[#09090B] text-[#EFEAE2] font-sans antialiased">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-12 focus:left-4 focus:z-[100] focus:rounded-md focus:bg-[#161616] focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-[#EFEAE2] focus:ring-2 focus:ring-[#C92A2A]"
        >
          Skip to main content
        </a>
        {children}
      </body>
    </html>
  );
}
