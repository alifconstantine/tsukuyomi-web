"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import {
  CloudDrizzle,
  Cpu,
  Download,
  Folder,
  GitBranch,
  Layers,
  Music,
  Pause,
  Play,
  SkipBack,
  SkipForward,
  Terminal,
} from "lucide-react";
import { RELEASE, WALLPAPERS } from "@/lib/release";

const TRACKS = [
  { title: "Moonlit Hyprland", artist: "Tsukuyomi Ambient", duration: "03:42" },
  { title: "Cloud Valley Drift", artist: "Ryoku Sessions", duration: "04:18" },
  { title: "Obsidian Terminal", artist: "Arch / CachyOS", duration: "02:55" },
] as const;

const DOCK_ITEMS = [
  {
    label: "Desktop & Notch",
    href: "#desktop",
    icon: Folder,
    tint: "bg-[#6C5CE7]/25 text-[#D8D3FF] border-[#8B7CFF]/30",
  },
  {
    label: "Boot & TUI Installer",
    href: "#boot",
    icon: Terminal,
    tint: "bg-[#242428]/90 text-[#EFEAE2] border-[#EAE2D5]/20",
  },
  {
    label: "WinBridge & DroidBridge",
    href: "#compat",
    icon: Layers,
    tint: "bg-[#C92A2A]/25 text-[#FFD8D8] border-[#C92A2A]/45",
  },
  {
    label: "System Requirements",
    href: "#specs",
    icon: Cpu,
    tint: "bg-[#2A6F97]/25 text-[#CFEFFF] border-[#4CA6D6]/35",
  },
  {
    label: "Download Offline ISO",
    href: "#download",
    icon: Download,
    tint: "bg-[#C92A2A] text-[#F7F5F0] border-[#E04B4B]/60",
  },
] as const;

const CALENDAR_DAYS = [
  1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22,
  23, 24, 25, 26, 27, 28, 29, 30,
];

export function DesktopHero() {
  const [wallpaperIdx, setWallpaperIdx] = useState(0);
  const [trackIdx, setTrackIdx] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [clockText, setClockText] = useState("12:03");

  useEffect(() => {
    const syncClock = () => {
      setClockText(
        new Intl.DateTimeFormat("en-GB", {
          hour: "2-digit",
          minute: "2-digit",
          hour12: false,
        }).format(new Date())
      );
    };
    syncClock();
    const id = window.setInterval(syncClock, 15_000);
    return () => window.clearInterval(id);
  }, []);

  const currentWallpaper = WALLPAPERS[wallpaperIdx];
  const currentTrack = TRACKS[trackIdx];

  return (
    <section
      id="top"
      aria-label="Tsukuyomi OS live desktop overview"
      className="relative flex min-h-[96svh] w-full flex-col justify-between overflow-hidden pt-11"
    >
      {/* Full-bleed real Tsukuyomi OS Wallpaper Canvas */}
      <div className="pointer-events-none absolute inset-0">
        <Image
          src={currentWallpaper.src}
          alt={currentWallpaper.alt}
          fill
          priority
          sizes="100vw"
          className="object-cover object-center transition-opacity duration-300"
        />
        {/* Calibrated atmospheric scrim: preserves artwork center while guaranteeing >= 7:1 text contrast at bottom */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(180deg, rgba(9,9,11,0.34) 0%, rgba(9,9,11,0.18) 34%, rgba(9,9,11,0.68) 68%, rgba(9,9,11,0.97) 96%, #09090B 100%)",
          }}
        />
      </div>

      {/* Live Tsukuyomi Desktop Widgets Layer (mirrors demo screenshot geometry) */}
      <div className="relative z-10 mx-auto flex w-full max-w-[1440px] flex-1 flex-col justify-between px-4 pt-6 pb-8 sm:px-6 lg:pt-8">
        {/* Upper Desktop Widget Field */}
        <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
          {/* Left Desktop Widget Stack: Tick Clock + Music (hidden when viewing raw unedited OS screenshot) */}
          <div
            className={`hidden w-[256px] flex-col gap-3.5 transition-opacity duration-200 lg:flex ${
              currentWallpaper.isScreenshot
                ? "pointer-events-none opacity-0"
                : "opacity-100"
            }`}
          >
            {/* Frosted Tick-Border Digital Clock Widget */}
            <div className="tsukuyomi-frost relative rounded-[22px] px-5 py-4 text-center">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-2 rounded-[16px] border border-dashed border-[#EAE2D5]/22"
              />
              <div className="font-mono text-[10px] tracking-[0.22em] text-[#B8B1A6] uppercase">
                TSUKUYOMI · WIB
              </div>
              <div className="mt-0.5 font-sans text-[44px] leading-none font-semibold tracking-[-0.03em] text-[#EFEAE2] tabular-nums">
                {clockText}
              </div>
            </div>

            {/* Frosted Music Player Widget */}
            <div className="tsukuyomi-frost rounded-[22px] p-4">
              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white/[0.08] text-[#EFEAE2]">
                  <Music className="h-5 w-5" aria-hidden="true" />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-semibold text-[#EFEAE2]">
                    {playing ? currentTrack.title : "Not Playing"}
                  </p>
                  <p className="truncate text-xs text-[#B8B1A6]">
                    {playing ? currentTrack.artist : "Press play to preview"}
                  </p>
                </div>
              </div>

              <div className="mt-3.5 h-1 w-full overflow-hidden rounded-full bg-white/15">
                <div
                  className={`h-full rounded-full bg-[#C92A2A] transition-[width] duration-300 ${
                    playing ? "w-2/3" : "w-1/6"
                  }`}
                />
              </div>

              <div className="mt-3 flex items-center justify-between px-1 text-[#EFEAE2]">
                <button
                  type="button"
                  onClick={() =>
                    setTrackIdx((i) => (i - 1 + TRACKS.length) % TRACKS.length)
                  }
                  aria-label="Previous track"
                  className="rounded-md p-1.5 text-[#B8B1A6] transition-colors duration-150 hover:bg-white/10 hover:text-[#EFEAE2]"
                >
                  <SkipBack className="h-4 w-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => setPlaying((p) => !p)}
                  aria-label={playing ? "Pause preview track" : "Play preview track"}
                  className="flex h-8 w-8 items-center justify-center rounded-full bg-white/12 text-[#EFEAE2] transition-colors duration-150 hover:bg-white/20"
                >
                  {playing ? (
                    <Pause className="h-4 w-4" aria-hidden="true" />
                  ) : (
                    <Play className="h-4 w-4 translate-x-[1px]" aria-hidden="true" />
                  )}
                </button>
                <button
                  type="button"
                  onClick={() => setTrackIdx((i) => (i + 1) % TRACKS.length)}
                  aria-label="Next track"
                  className="rounded-md p-1.5 text-[#B8B1A6] transition-colors duration-150 hover:bg-white/10 hover:text-[#EFEAE2]"
                >
                  <SkipForward className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>

          {/* Right Desktop Widget Stack: Weather + Calendar + Wallpaper Switcher */}
          <div className="hidden w-[256px] flex-col gap-3.5 lg:flex">
            {/* Frosted Weather Widget */}
            <div
              className={`tsukuyomi-frost rounded-[22px] p-4 transition-opacity duration-200 ${
                currentWallpaper.isScreenshot
                  ? "pointer-events-none opacity-0"
                  : "opacity-100"
              }`}
            >
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-xs font-medium text-[#B8B1A6]">Bandung</p>
                  <p className="mt-0.5 text-3xl font-semibold tracking-[-0.03em] text-[#EFEAE2] tabular-nums">
                    29°
                  </p>
                </div>
                <div className="text-right">
                  <CloudDrizzle
                    className="ml-auto h-4 w-4 text-[#B8B1A6]"
                    aria-hidden="true"
                  />
                  <p className="mt-1 text-xs text-[#EFEAE2]">Drizzle</p>
                  <p className="font-mono text-[11px] text-[#B8B1A6] tabular-nums">
                    H:29° L:21°
                  </p>
                </div>
              </div>
              <div className="mt-3 grid grid-cols-4 border-t border-[#EAE2D5]/12 pt-2.5 text-center font-mono text-[11px] tabular-nums">
                <div>
                  <div className="text-[#9E978B]">Now</div>
                  <div className="mt-0.5 text-[#EFEAE2]">29°</div>
                </div>
                <div>
                  <div className="text-[#9E978B]">1PM</div>
                  <div className="mt-0.5 text-[#EFEAE2]">28°</div>
                </div>
                <div>
                  <div className="text-[#9E978B]">2PM</div>
                  <div className="mt-0.5 text-[#EFEAE2]">27°</div>
                </div>
                <div>
                  <div className="text-[#9E978B]">3PM</div>
                  <div className="mt-0.5 text-[#EFEAE2]">26°</div>
                </div>
              </div>
            </div>

            {/* Frosted Calendar Widget (mirrors crimson 30 badge from screenshot) */}
            <div
              className={`tsukuyomi-frost rounded-[22px] p-4 transition-opacity duration-200 ${
                currentWallpaper.isScreenshot
                  ? "pointer-events-none opacity-0"
                  : "opacity-100"
              }`}
            >
              <div className="flex items-start justify-between gap-3">
                <div className="flex flex-col justify-between">
                  <span className="font-mono text-[10px] font-semibold tracking-wider text-[#C92A2A] uppercase">
                    MONDAY
                  </span>
                  <span className="mt-1 text-3xl leading-none font-semibold text-[#EFEAE2] tabular-nums">
                    30
                  </span>
                  <span className="mt-4 text-[11px] text-[#B8B1A6]">
                    November 2026
                  </span>
                </div>
                <div className="grid grid-cols-7 gap-x-1.5 gap-y-1 text-center font-mono text-[10px] tabular-nums">
                  {["S", "M", "T", "W", "T", "F", "S"].map((d, idx) => (
                    <span key={`${d}-${idx}`} className="text-[#9E978B]">
                      {d}
                    </span>
                  ))}
                  {CALENDAR_DAYS.map((day) => (
                    <span
                      key={day}
                      className={
                        day === 30
                          ? "flex h-4 w-4 items-center justify-center rounded-full bg-[#C92A2A] font-semibold text-[#F7F5F0]"
                          : "flex h-4 w-4 items-center justify-center text-[#EFEAE2]/85"
                      }
                    >
                      {day}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Ryogami Wallpaper Picker Pill */}
            <div
              role="group"
              aria-label="Preview bundled wallpapers"
              className="tsukuyomi-frost flex items-center justify-between gap-1 rounded-full p-1"
            >
              {WALLPAPERS.map((wp, idx) => (
                <button
                  key={wp.id}
                  type="button"
                  onClick={() => setWallpaperIdx(idx)}
                  aria-pressed={wallpaperIdx === idx}
                  className={`flex-1 whitespace-nowrap rounded-full px-2 py-1 text-[11px] font-medium transition-colors duration-150 ${
                    wallpaperIdx === idx
                      ? "bg-[#EFEAE2] text-[#09090B]"
                      : "text-[#B8B1A6] hover:text-[#EFEAE2]"
                  }`}
                >
                  {wp.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Lower Thesis + Primary CTA + Floating Dock */}
        <div className="mt-auto pt-24 lg:pt-12">
          <div className="mx-auto max-w-3xl text-center">
            <h1 className="text-balance text-5xl font-bold tracking-[-0.035em] text-[#EFEAE2] sm:text-6xl lg:text-[4.25rem] lg:leading-[1.02]">
              Tsukuyomi OS
            </h1>
            <p className="mx-auto mt-4 max-w-[60ch] text-pretty text-base leading-relaxed text-[#D2CBC0] sm:text-lg">
              CachyOS and Hyprland assembled with Limine UKI snapshots, a 13-tab
              Dynamic Notch, and offline Windows and Android runtimes in one{" "}
              <span className="font-mono text-[#EFEAE2] tabular-nums">
                {RELEASE.isoSize}
              </span>{" "}
              ISO.
            </p>

            {/* Primary & Secondary Actions */}
            <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
              <a
                href={RELEASE.urls.sourceforgeIso}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-12 items-center gap-2.5 rounded-full bg-[#C92A2A] px-7 text-sm font-semibold text-[#F7F5F0] shadow-[0_14px_34px_-10px_rgba(201,42,42,0.65)] transition-colors duration-150 hover:bg-[#DC3838]"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                <span>Download Offline ISO ({RELEASE.isoSize})</span>
              </a>

              <a
                href={RELEASE.urls.githubOsRelease}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-12 items-center gap-2 rounded-full border border-[#EAE2D5]/22 bg-[#121214]/80 px-6 text-sm font-medium text-[#EFEAE2] backdrop-blur-md transition-colors duration-150 hover:border-[#EAE2D5]/40 hover:bg-[#1C1C20]"
              >
                <GitBranch className="h-4 w-4" aria-hidden="true" />
                <span>Release {RELEASE.version}</span>
              </a>
            </div>

            <p className="mt-4 font-mono text-xs text-[#9E978B] tabular-nums">
              <span translate="no">x86-64 UEFI</span> ·{" "}
              <span translate="no">linux-cachyos</span> ·{" "}
              <span translate="no">Hyprland 0.57+</span> ·{" "}
              <span translate="no">GPL-3.0</span>
            </p>
          </div>

          {/* Mobile Wallpaper Switcher */}
          <div className="mt-6 flex justify-center lg:hidden">
            <div
              role="group"
              aria-label="Preview bundled wallpapers"
              className="tsukuyomi-frost inline-flex items-center gap-1 rounded-full p-1"
            >
              {WALLPAPERS.map((wp, idx) => (
                <button
                  key={wp.id}
                  type="button"
                  onClick={() => setWallpaperIdx(idx)}
                  aria-pressed={wallpaperIdx === idx}
                  className={`rounded-full px-3 py-1 text-xs font-medium transition-colors duration-150 ${
                    wallpaperIdx === idx
                      ? "bg-[#EFEAE2] text-[#09090B]"
                      : "text-[#B8B1A6] hover:text-[#EFEAE2]"
                  }`}
                >
                  {wp.label}
                </button>
              ))}
            </div>
          </div>

          {/* Authentic Floating Frosted Dock (mirrors demo screenshot bottom center) */}
          <div className="mt-8 flex justify-center">
            <nav
              aria-label="Desktop dock shortcuts"
              className="tsukuyomi-dock inline-flex items-center gap-2 rounded-2xl px-3 py-2"
            >
              {DOCK_ITEMS.map((item) => {
                const Icon = item.icon;
                return (
                  <a
                    key={item.href}
                    href={item.href}
                    aria-label={item.label}
                    title={item.label}
                    className={`group relative flex h-11 w-11 items-center justify-center rounded-xl border transition-transform duration-150 hover:-translate-y-1 ${item.tint}`}
                  >
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </a>
                );
              })}
            </nav>
          </div>
        </div>
      </div>
    </section>
  );
}
