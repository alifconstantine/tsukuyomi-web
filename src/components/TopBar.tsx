"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { Download } from "lucide-react";
import { RELEASE } from "@/lib/release";

const NAV_LINKS = [
  { label: "Features", href: "#features" },
  { label: "Compatibility", href: "#compat" },
  { label: "Boot & TUI", href: "#boot" },
  { label: "Requirements", href: "#specs" },
  { label: "Download", href: "#download" },
] as const;

export function TopBar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 340);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 h-16 transition-colors duration-200 ${
        scrolled
          ? "border-b border-[#E5E8EF] bg-white/88 backdrop-blur-md"
          : "bg-transparent"
      }`}
    >
      <div className="mx-auto flex h-full max-w-[1280px] items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Left: Brand */}
        <a
          href="#top"
          translate="no"
          className={`flex items-center gap-2.5 text-[15px] font-semibold tracking-[-0.01em] transition-colors duration-200 ${
            scrolled ? "text-[#111318]" : "text-white"
          }`}
        >
          <Image
            src="/images/tsukuyomi-emblem.png"
            alt="Tsukuyomi OS Emblem"
            width={24}
            height={24}
            className="rounded-full shadow-xs"
            priority
          />
          <span>Tsukuyomi OS</span>
        </a>

        {/* Center: Clean Navigation Links */}
        <nav aria-label="Primary" className="hidden items-center gap-7 md:flex">
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className={`text-sm font-medium transition-colors duration-150 ${
                scrolled
                  ? "text-[#4B5260] hover:text-[#111318]"
                  : "text-white/90 hover:text-white"
              }`}
            >
              {item.label}
            </a>
          ))}
          <a
            href={RELEASE.urls.githubOs}
            target="_blank"
            rel="noopener noreferrer"
            className={`text-sm font-medium transition-colors duration-150 ${
              scrolled
                ? "text-[#4B5260] hover:text-[#111318]"
                : "text-white/90 hover:text-white"
            }`}
          >
            GitHub
          </a>
        </nav>

        {/* Right: Pill Action */}
        <a
          href={RELEASE.urls.sourceforgeIso}
          target="_blank"
          rel="noopener noreferrer"
          className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold transition-colors duration-150 sm:text-[13px] ${
            scrolled
              ? "bg-[#111318] text-white hover:bg-[#262A34]"
              : "border border-white/30 bg-white/18 text-white backdrop-blur-md hover:bg-white/28"
          }`}
        >
          <Download className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Get {RELEASE.version}</span>
        </a>
      </div>
    </header>
  );
}
