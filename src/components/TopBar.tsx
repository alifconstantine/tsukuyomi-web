"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import {
  BatteryMedium,
  Bluetooth,
  Download,
  ExternalLink,
  Search,
  Volume2,
  Wifi,
  X,
} from "lucide-react";
import { RELEASE } from "@/lib/release";

const NAV_LINKS = [
  { label: "Desktop", href: "#desktop" },
  { label: "Boot & TUI", href: "#boot" },
  { label: "Compatibility", href: "#compat" },
  { label: "Requirements", href: "#specs" },
  { label: "Download", href: "#download" },
] as const;

export function TopBar() {
  const [notchOpen, setNotchOpen] = useState(false);
  const [timeLabel, setTimeLabel] = useState("12:03");
  const [dateLabel, setDateLabel] = useState("Mon 30 Nov");

  useEffect(() => {
    const updateClock = () => {
      const now = new Date();
      setTimeLabel(
        new Intl.DateTimeFormat("en-GB", {
          hour: "2-digit",
          minute: "2-digit",
          hour12: false,
        }).format(now)
      );
      setDateLabel(
        new Intl.DateTimeFormat("en-GB", {
          weekday: "short",
          day: "2-digit",
          month: "short",
        }).format(now)
      );
    };
    updateClock();
    const id = window.setInterval(updateClock, 15_000);
    return () => window.clearInterval(id);
  }, []);

  useEffect(() => {
    if (!notchOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setNotchOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [notchOpen]);

  return (
    <header className="tsukuyomi-bar fixed inset-x-0 top-0 z-50 h-11">
      <div className="mx-auto flex h-full max-w-[1440px] items-center justify-between px-4 sm:px-6">
        {/* Left: OS emblem + menu bar items */}
        <div className="flex min-w-0 items-center gap-5">
          <a
            href="#top"
            translate="no"
            className="flex shrink-0 items-center gap-2 text-sm font-semibold tracking-[-0.01em] text-[#EFEAE2] transition-opacity duration-150 hover:opacity-85"
          >
            <Image
              src="/images/tsukuyomi-emblem.png"
              alt="Tsukuyomi OS Emblem"
              width={20}
              height={20}
              className="rounded-full"
              priority
            />
            <span>Tsukuyomi</span>
          </a>

          <nav aria-label="Primary" className="hidden items-center gap-1 md:flex">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="rounded-md px-2.5 py-1 text-[13px] font-medium text-[#B8B1A6] transition-colors duration-150 hover:bg-white/[0.06] hover:text-[#EFEAE2]"
              >
                {item.label}
              </a>
            ))}
          </nav>
        </div>

        {/* Center: Live QS Bar Dynamic Notch Pill */}
        <div className="relative flex items-center justify-center">
          <button
            type="button"
            onClick={() => setNotchOpen((v) => !v)}
            aria-expanded={notchOpen}
            aria-controls="topbar-notch-drawer"
            aria-label="Toggle Dynamic Notch status preview"
            className="group flex h-7 items-center gap-2.5 rounded-full border border-[#EAE2D5]/15 bg-[#121214]/90 px-3 text-xs text-[#EFEAE2] transition-colors duration-150 hover:border-[#EAE2D5]/30 hover:bg-[#1A1A1D]"
          >
            <span
              className="h-1.5 w-1.5 rounded-full bg-[#C92A2A]"
              aria-hidden="true"
            />
            <span
              translate="no"
              className="font-mono text-[11px] text-[#B8B1A6] tabular-nums"
            >
              {RELEASE.version}
            </span>
            <span className="h-3 w-px bg-[#EAE2D5]/15" aria-hidden="true" />
            <span className="font-mono text-[11px] font-medium text-[#EFEAE2] tabular-nums">
              {timeLabel}
            </span>
            <span className="hidden items-end gap-[2px] sm:flex" aria-hidden="true">
              <span className="eq-bar h-2.5 w-[2px] rounded-full bg-[#EAE2D5]/75" />
              <span className="eq-bar eq-bar-2 h-3 w-[2px] rounded-full bg-[#C92A2A]" />
              <span className="eq-bar eq-bar-3 h-2 w-[2px] rounded-full bg-[#EAE2D5]/75" />
            </span>
          </button>

          {notchOpen ? (
            <div
              id="topbar-notch-drawer"
              role="region"
              aria-label="Dynamic Notch release summary"
              className="tsukuyomi-frost overscroll-contain absolute top-10 left-1/2 w-[320px] -translate-x-1/2 rounded-2xl p-4 text-left sm:w-[360px]"
            >
              <div className="flex items-center justify-between border-b border-[#EAE2D5]/10 pb-2.5">
                <div className="flex items-center gap-2">
                  <span
                    className="h-2 w-2 rounded-full bg-[#C92A2A]"
                    aria-hidden="true"
                  />
                  <span className="text-xs font-semibold tracking-wide text-[#EFEAE2]">
                    Tsukuyomi OS {RELEASE.version}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => setNotchOpen(false)}
                  aria-label="Close Dynamic Notch preview"
                  className="rounded-md p-1 text-[#9E978B] transition-colors duration-150 hover:bg-white/10 hover:text-[#EFEAE2]"
                >
                  <X className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </div>

              <dl className="mt-3 space-y-2 text-xs">
                <div className="flex items-center justify-between">
                  <dt className="text-[#9E978B]">Desktop Package</dt>
                  <dd translate="no" className="font-mono text-[#EFEAE2]">
                    ryoku-08ff328 · r42
                  </dd>
                </div>
                <div className="flex items-center justify-between">
                  <dt className="text-[#9E978B]">Offline ISO</dt>
                  <dd className="font-mono text-[#EFEAE2] tabular-nums">
                    {RELEASE.isoSize} · SourceForge
                  </dd>
                </div>
                <div className="flex items-center justify-between">
                  <dt className="text-[#9E978B]">Firmware Target</dt>
                  <dd className="font-mono text-[#EFEAE2]">UEFI · Limine UKI</dd>
                </div>
              </dl>

              <div className="mt-3.5 flex items-center gap-2 border-t border-[#EAE2D5]/10 pt-3">
                <a
                  href={RELEASE.urls.sourceforgeIso}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-lg bg-[#C92A2A] px-3 py-1.5 text-xs font-semibold text-[#F7F5F0] transition-colors duration-150 hover:bg-[#DC3838]"
                >
                  <Download className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Download ISO</span>
                </a>
                <a
                  href="#desktop"
                  onClick={() => setNotchOpen(false)}
                  className="inline-flex items-center gap-1 rounded-lg border border-[#EAE2D5]/15 px-3 py-1.5 text-xs font-medium text-[#EFEAE2] transition-colors duration-150 hover:bg-white/[0.06]"
                >
                  <span>Explore Notch</span>
                  <ExternalLink className="h-3 w-3" aria-hidden="true" />
                </a>
              </div>
            </div>
          ) : null}
        </div>

        {/* Right: OS status tray + direct download */}
        <div className="flex shrink-0 items-center gap-3">
          <div
            className="hidden items-center gap-2.5 text-[#B8B1A6] lg:flex"
            aria-hidden="true"
          >
            <Wifi className="h-3.5 w-3.5" />
            <Bluetooth className="h-3.5 w-3.5" />
            <Volume2 className="h-3.5 w-3.5" />
            <span className="flex items-center gap-1 font-mono text-[11px] tabular-nums">
              <BatteryMedium className="h-3.5 w-3.5" />
              84%
            </span>
            <Search className="h-3.5 w-3.5" />
            <span className="font-mono text-[11px] text-[#EFEAE2] tabular-nums">
              {dateLabel}
            </span>
          </div>

          <a
            href="#download"
            className="inline-flex items-center gap-1.5 rounded-full bg-[#C92A2A] px-3 py-1 text-xs font-semibold text-[#F7F5F0] transition-colors duration-150 hover:bg-[#DC3838]"
          >
            <Download className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Get ISO</span>
          </a>
        </div>
      </div>
    </header>
  );
}
