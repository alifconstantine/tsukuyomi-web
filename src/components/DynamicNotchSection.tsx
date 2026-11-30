"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import {
  BellOff,
  Bluetooth,
  ChevronLeft,
  ChevronRight,
  Coffee,
  Cpu,
  FileArchive,
  FolderOpen,
  HardDrive,
  Home,
  Music,
  Pause,
  Play,
  RotateCcw,
  Sun,
  Timer,
  UploadCloud,
  Volume2,
  Wifi,
} from "lucide-react";

type NotchTabId = "home" | "music" | "files" | "timer" | "system";

const NOTCH_TABS: { id: NotchTabId; label: string; icon: typeof Home }[] = [
  { id: "home", label: "Home", icon: Home },
  { id: "music", label: "Music", icon: Music },
  { id: "files", label: "Files", icon: FolderOpen },
  { id: "timer", label: "Timer", icon: Timer },
  { id: "system", label: "System", icon: Cpu },
];

const SHELL_MODULES = [
  {
    name: "QS Bar Islands & Dynamic Notch",
    detail:
      "Three-pill frosted top bar whose center island morphs into 13 on-demand modules — Home, Music, Calendar, To-Do, Timer, Notifications, Clipboard, Files, Translate, Teleprompter, Weather, Health, and System.",
  },
  {
    name: "Tsukuyomi Hub & Store",
    detail:
      "Unified monochrome control center for Theme & Accent, Bar Studio, Dock Stage Editor, Lockscreen themes, and Compatibility, paired with Flatpak/Flathub apps and Compat Add-ons.",
  },
  {
    name: "Wallpapers (ryogami) & Monitor (ryomanager)",
    detail:
      "Press Super+W for shader wallpaper previews with Cloud Valley pre-selected. Open Tsukuyomi Monitor for Processes, Performance, LUKS/Btrfs storage, and GPU telemetry hardened for Wayland.",
  },
  {
    name: "Automatic Software Renderer Profile",
    detail:
      "When running inside a VM or on llvmpipe, TSUKUYOMI_SOFTWARE_RENDERER=1 disables FBO blur passes and heavy transitions from frame one so input stays crisp.",
  },
] as const;

export function DynamicNotchSection() {
  const [activeTab, setActiveTab] = useState<NotchTabId>("home");

  // Home controls
  const [wifiOn, setWifiOn] = useState(true);
  const [btOn, setBtOn] = useState(true);
  const [focusOn, setFocusOn] = useState(false);
  const [coffeeOn, setCoffeeOn] = useState(true);
  const [brightness, setBrightness] = useState(78);
  const [volume, setVolume] = useState(64);

  // Music state
  const [musicPlaying, setMusicPlaying] = useState(true);

  // Files shelf selection
  const [selectedFile, setSelectedFile] = useState<"exe" | "apk" | "tar">("exe");

  // Live Pomodoro Timer
  const [secondsLeft, setSecondsLeft] = useState(25 * 60);
  const [timerRunning, setTimerRunning] = useState(false);

  // System Android state
  const [androidAwake, setAndroidAwake] = useState(true);

  useEffect(() => {
    if (!timerRunning) return;
    const id = window.setInterval(() => {
      setSecondsLeft((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => window.clearInterval(id);
  }, [timerRunning]);

  const tabIndex = NOTCH_TABS.findIndex((t) => t.id === activeTab);
  const goPrev = () =>
    setActiveTab(
      NOTCH_TABS[(tabIndex - 1 + NOTCH_TABS.length) % NOTCH_TABS.length].id
    );
  const goNext = () =>
    setActiveTab(NOTCH_TABS[(tabIndex + 1) % NOTCH_TABS.length].id);

  const mm = String(Math.floor(secondsLeft / 60)).padStart(2, "0");
  const ss = String(secondsLeft % 60).padStart(2, "0");

  return (
    <section
      id="desktop"
      aria-labelledby="desktop-heading"
      className="border-t border-[#EAE2D5]/10 bg-[#09090B]"
    >
      <div className="mx-auto max-w-[1440px] px-4 py-24 sm:px-6 lg:py-32">
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-12 lg:items-start lg:gap-12">
          {/* Left Editorial Column (Hairline rows, zero cards) */}
          <div className="lg:col-span-5">
            <h2
              id="desktop-heading"
              className="text-balance text-3xl font-bold tracking-[-0.03em] text-[#EFEAE2] sm:text-4xl"
            >
              Dynamic Notch and the Ryoku Desktop
            </h2>
            <p className="mt-4 max-w-[54ch] text-pretty text-base leading-relaxed text-[#B8B1A6]">
              Every desktop utility lives inside one calm, monochrome grammar
              built on Hyprland and Quickshell. Only one Dynamic Notch module
              mounts at a time, keeping idle memory overhead low.
            </p>

            <dl className="mt-10 divide-y divide-[#EAE2D5]/11 border-y border-[#EAE2D5]/11">
              {SHELL_MODULES.map((mod) => (
                <div key={mod.name} className="py-5">
                  <dt className="text-[15px] font-semibold text-[#EFEAE2]">
                    {mod.name}
                  </dt>
                  <dd className="mt-1.5 text-sm leading-relaxed text-[#9E978B]">
                    {mod.detail}
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          {/* Right Interactive Live OS Surface: Dynamic Notch Simulator */}
          <div className="lg:col-span-7">
            <div className="relative overflow-hidden rounded-[28px] border border-[#EAE2D5]/14 bg-[#0D0D10]">
              {/* Subtle wallpaper ambiance behind the simulated top bar & Notch */}
              <div className="pointer-events-none absolute inset-0 opacity-35">
                <Image
                  src="/images/cloud-valley.webp"
                  alt=""
                  fill
                  sizes="(min-width: 1024px) 58vw, 100vw"
                  className="object-cover object-center"
                />
                <div className="absolute inset-0 bg-gradient-to-b from-[#09090B]/70 via-[#09090B]/55 to-[#09090B]/95" />
              </div>

              {/* Simulated QS Bar Islands Top Strip */}
              <div className="relative z-10 flex items-center justify-between border-b border-[#EAE2D5]/10 bg-[#121215]/80 px-4 py-2.5 backdrop-blur-md">
                <div className="flex items-center gap-2 font-mono text-[11px] text-[#B8B1A6]">
                  <span className="h-2 w-2 rounded-full bg-[#EFEAE2]" aria-hidden="true" />
                  <span translate="no">WS 1 · Hyprland</span>
                </div>
                <span className="font-mono text-[11px] text-[#9E978B]">
                  Interactive Preview · Click tabs &amp; controls
                </span>
                <span className="hidden font-mono text-[11px] text-[#B8B1A6] tabular-nums sm:inline">
                  RAM 3.8 / 16&nbsp;GiB
                </span>
              </div>

              {/* Centered Morphing Dynamic Notch Panel */}
              <div className="relative z-10 px-4 pt-6 pb-8 sm:px-8 sm:pt-8 sm:pb-10">
                <div className="mx-auto max-w-[580px] rounded-[24px] border border-[#EAE2D5]/14 bg-[#161616]/94 p-5 shadow-[0_28px_60px_-14px_rgba(0,0,0,0.85)] backdrop-blur-xl">
                  {/* Notch Header & Tab Switcher */}
                  <div className="flex items-center justify-between gap-2 border-b border-[#EAE2D5]/10 pb-3.5">
                    <button
                      type="button"
                      onClick={goPrev}
                      aria-label="Previous Notch tab"
                      className="rounded-lg p-1.5 text-[#9E978B] transition-colors duration-150 hover:bg-white/[0.07] hover:text-[#EFEAE2]"
                    >
                      <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                    </button>

                    <div
                      role="tablist"
                      aria-label="Dynamic Notch modules"
                      className="flex flex-wrap items-center justify-center gap-1"
                    >
                      {NOTCH_TABS.map((tab) => {
                        const Icon = tab.icon;
                        const active = tab.id === activeTab;
                        return (
                          <button
                            key={tab.id}
                            type="button"
                            role="tab"
                            aria-selected={active}
                            onClick={() => setActiveTab(tab.id)}
                            className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-medium transition-colors duration-150 ${
                              active
                                ? "bg-[#EFEAE2] text-[#111114]"
                                : "text-[#B8B1A6] hover:bg-white/[0.06] hover:text-[#EFEAE2]"
                            }`}
                          >
                            <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>{tab.label}</span>
                          </button>
                        );
                      })}
                    </div>

                    <button
                      type="button"
                      onClick={goNext}
                      aria-label="Next Notch tab"
                      className="rounded-lg p-1.5 text-[#9E978B] transition-colors duration-150 hover:bg-white/[0.07] hover:text-[#EFEAE2]"
                    >
                      <ChevronRight className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </div>

                  {/* Active Notch Module Body */}
                  <div className="mt-4 min-h-[248px]">
                    {activeTab === "home" && (
                      <div className="space-y-4">
                        <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
                          <button
                            type="button"
                            onClick={() => setWifiOn((v) => !v)}
                            aria-pressed={wifiOn}
                            className={`flex h-12 items-center gap-2.5 rounded-xl border px-3 text-left text-xs font-medium transition-colors duration-150 ${
                              wifiOn
                                ? "border-[#EFEAE2]/25 bg-[#EFEAE2]/12 text-[#EFEAE2]"
                                : "border-[#EAE2D5]/10 bg-white/[0.03] text-[#9E978B]"
                            }`}
                          >
                            <Wifi className="h-4 w-4 shrink-0" aria-hidden="true" />
                            <span>Wi-Fi</span>
                          </button>

                          <button
                            type="button"
                            onClick={() => setBtOn((v) => !v)}
                            aria-pressed={btOn}
                            className={`flex h-12 items-center gap-2.5 rounded-xl border px-3 text-left text-xs font-medium transition-colors duration-150 ${
                              btOn
                                ? "border-[#EFEAE2]/25 bg-[#EFEAE2]/12 text-[#EFEAE2]"
                                : "border-[#EAE2D5]/10 bg-white/[0.03] text-[#9E978B]"
                            }`}
                          >
                            <Bluetooth className="h-4 w-4 shrink-0" aria-hidden="true" />
                            <span>Bluetooth</span>
                          </button>

                          <button
                            type="button"
                            onClick={() => setFocusOn((v) => !v)}
                            aria-pressed={focusOn}
                            className={`flex h-12 items-center gap-2.5 rounded-xl border px-3 text-left text-xs font-medium transition-colors duration-150 ${
                              focusOn
                                ? "border-[#C92A2A]/60 bg-[#C92A2A]/20 text-[#EFEAE2]"
                                : "border-[#EAE2D5]/10 bg-white/[0.03] text-[#9E978B]"
                            }`}
                          >
                            <BellOff className="h-4 w-4 shrink-0" aria-hidden="true" />
                            <span>Focus</span>
                          </button>

                          <button
                            type="button"
                            onClick={() => setCoffeeOn((v) => !v)}
                            aria-pressed={coffeeOn}
                            className={`flex h-12 items-center gap-2.5 rounded-xl border px-3 text-left text-xs font-medium transition-colors duration-150 ${
                              coffeeOn
                                ? "border-[#E09F3E]/50 bg-[#E09F3E]/16 text-[#F5D08A]"
                                : "border-[#EAE2D5]/10 bg-white/[0.03] text-[#9E978B]"
                            }`}
                          >
                            <Coffee className="h-4 w-4 shrink-0" aria-hidden="true" />
                            <span>Coffee</span>
                          </button>
                        </div>

                        <div className="space-y-3 border-t border-[#EAE2D5]/10 pt-4">
                          <label className="flex items-center gap-3 text-xs text-[#B8B1A6]">
                            <Sun className="h-4 w-4 shrink-0 text-[#EFEAE2]" aria-hidden="true" />
                            <span className="w-16">Display</span>
                            <input
                              type="range"
                              min={10}
                              max={100}
                              value={brightness}
                              onChange={(e) => setBrightness(Number(e.target.value))}
                              className="h-1.5 flex-1 cursor-pointer accent-[#C92A2A]"
                            />
                            <span className="w-9 text-right font-mono text-[#EFEAE2] tabular-nums">
                              {brightness}%
                            </span>
                          </label>

                          <label className="flex items-center gap-3 text-xs text-[#B8B1A6]">
                            <Volume2 className="h-4 w-4 shrink-0 text-[#EFEAE2]" aria-hidden="true" />
                            <span className="w-16">Sound</span>
                            <input
                              type="range"
                              min={0}
                              max={100}
                              value={volume}
                              onChange={(e) => setVolume(Number(e.target.value))}
                              className="h-1.5 flex-1 cursor-pointer accent-[#C92A2A]"
                            />
                            <span className="w-9 text-right font-mono text-[#EFEAE2] tabular-nums">
                              {volume}%
                            </span>
                          </label>
                        </div>

                        <p className="font-mono text-[11px] text-[#9E978B]">
                          Config persisted in{" "}
                          <span translate="no" className="text-[#B8B1A6]">
                            ~/.config/ryoku/notch.json
                          </span>
                        </p>
                      </div>
                    )}

                    {activeTab === "music" && (
                      <div className="flex flex-col gap-5 sm:flex-row sm:items-center">
                        <div className="relative h-36 w-36 shrink-0 overflow-hidden rounded-2xl border border-[#EAE2D5]/15">
                          <Image
                            src="/images/crimson-headphones.webp"
                            alt="Now playing artwork inside Dynamic Notch"
                            width={144}
                            height={144}
                            className="h-full w-full object-cover"
                          />
                        </div>
                        <div className="min-w-0 flex-1">
                          <p className="truncate text-lg font-semibold text-[#EFEAE2]">
                            Midnight Hyprland
                          </p>
                          <p className="text-xs text-[#9E978B]">
                            MPRIS · PipeWire · Synced LRCLIB Lyrics
                          </p>
                          <p className="mt-3 border-l-2 border-[#C92A2A] pl-3 text-xs leading-relaxed text-[#D2CBC0]">
                            “Quiet obsidian glass under the crescent bar,
                            everything within one keystroke.”
                          </p>
                          <div className="mt-4 flex items-center gap-3">
                            <button
                              type="button"
                              onClick={() => setMusicPlaying((v) => !v)}
                              aria-label={musicPlaying ? "Pause music" : "Play music"}
                              className="inline-flex items-center gap-1.5 rounded-full bg-[#EFEAE2] px-4 py-1.5 text-xs font-semibold text-[#111114] transition-opacity duration-150 hover:opacity-90"
                            >
                              {musicPlaying ? (
                                <Pause className="h-3.5 w-3.5" aria-hidden="true" />
                              ) : (
                                <Play className="h-3.5 w-3.5" aria-hidden="true" />
                              )}
                              <span>{musicPlaying ? "Playing" : "Paused"}</span>
                            </button>
                            <span className="font-mono text-xs text-[#9E978B] tabular-nums">
                              02:14 / 03:42
                            </span>
                          </div>
                        </div>
                      </div>
                    )}

                    {activeTab === "files" && (
                      <div className="space-y-4">
                        <div className="flex items-center justify-between text-xs">
                          <span className="font-medium text-[#EFEAE2]">
                            Shelf Dropzone
                          </span>
                          <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-[#9E978B]">
                            <UploadCloud className="h-3.5 w-3.5" aria-hidden="true" />
                            rclone GDrive ready
                          </span>
                        </div>

                        <div className="divide-y divide-[#EAE2D5]/10 rounded-xl border border-[#EAE2D5]/10 bg-[#1B1B1E]">
                          {[
                            {
                              id: "exe" as const,
                              name: "npp.8.7.Installer.x64.exe",
                              meta: "4.6 MiB · Win32 Setup",
                              action: "Install App (WinBridge)",
                            },
                            {
                              id: "apk" as const,
                              name: "AuroraStore-4.6.2.apk",
                              meta: "8.9 MiB · Android Package",
                              action: "Install App (DroidBridge)",
                            },
                            {
                              id: "tar" as const,
                              name: "project-backup.tar.zst",
                              meta: "142 MiB · Archive",
                              action: "Extract Archive",
                            },
                          ].map((f) => (
                            <button
                              key={f.id}
                              type="button"
                              onClick={() => setSelectedFile(f.id)}
                              className={`flex w-full items-center justify-between px-3.5 py-2.5 text-left text-xs transition-colors duration-150 ${
                                selectedFile === f.id
                                  ? "bg-white/[0.08] text-[#EFEAE2]"
                                  : "text-[#B8B1A6] hover:bg-white/[0.04]"
                              }`}
                            >
                              <span className="flex min-w-0 items-center gap-2.5">
                                <FileArchive
                                  className="h-4 w-4 shrink-0 text-[#9E978B]"
                                  aria-hidden="true"
                                />
                                <span translate="no" className="truncate font-mono">
                                  {f.name}
                                </span>
                              </span>
                              <span className="ml-2 shrink-0 text-[11px] text-[#9E978B]">
                                {f.meta}
                              </span>
                            </button>
                          ))}
                        </div>

                        <div className="flex flex-wrap items-center gap-2 pt-1">
                          <span className="inline-flex items-center rounded-full bg-[#C92A2A] px-3 py-1 text-xs font-semibold text-[#F7F5F0]">
                            {selectedFile === "exe"
                              ? "Install App · WinBridge"
                              : selectedFile === "apk"
                                ? "Install App · DroidBridge"
                                : "Extract Here"}
                          </span>
                          <span className="rounded-full border border-[#EAE2D5]/15 px-3 py-1 text-xs text-[#B8B1A6]">
                            Compress
                          </span>
                          <span className="rounded-full border border-[#EAE2D5]/15 px-3 py-1 text-xs text-[#B8B1A6]">
                            Convert
                          </span>
                          <span className="rounded-full border border-[#EAE2D5]/15 px-3 py-1 text-xs text-[#B8B1A6]">
                            GDrive
                          </span>
                        </div>
                      </div>
                    )}

                    {activeTab === "timer" && (
                      <div className="flex flex-col items-center justify-center py-6 text-center">
                        <span className="font-mono text-xs text-[#9E978B]">
                          Pomodoro Focus · Cycle 1 of 4
                        </span>
                        <div className="mt-2 font-mono text-5xl font-semibold tracking-tight text-[#EFEAE2] tabular-nums">
                          {mm}:{ss}
                        </div>
                        <div className="mt-5 flex items-center gap-2.5">
                          <button
                            type="button"
                            onClick={() => setTimerRunning((v) => !v)}
                            className="inline-flex items-center gap-1.5 rounded-full bg-[#C92A2A] px-5 py-2 text-xs font-semibold text-[#F7F5F0] transition-colors duration-150 hover:bg-[#DC3838]"
                          >
                            {timerRunning ? (
                              <Pause className="h-3.5 w-3.5" aria-hidden="true" />
                            ) : (
                              <Play className="h-3.5 w-3.5" aria-hidden="true" />
                            )}
                            <span>{timerRunning ? "Pause" : "Start Focus"}</span>
                          </button>
                          <button
                            type="button"
                            onClick={() => {
                              setTimerRunning(false);
                              setSecondsLeft(25 * 60);
                            }}
                            aria-label="Reset Pomodoro timer"
                            className="inline-flex items-center gap-1.5 rounded-full border border-[#EAE2D5]/15 px-4 py-2 text-xs font-medium text-[#EFEAE2] transition-colors duration-150 hover:bg-white/[0.06]"
                          >
                            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>Reset</span>
                          </button>
                        </div>
                      </div>
                    )}

                    {activeTab === "system" && (
                      <div className="space-y-4">
                        <div className="space-y-2.5 font-mono text-xs tabular-nums">
                          {[
                            { label: "CPU (linux-cachyos)", val: "14%", pct: "14%" },
                            { label: "RAM (Btrfs + zram)", val: "3.8 / 16 GiB", pct: "24%" },
                            { label: "GPU (Vulkan DRM)", val: "42°C · 11%", pct: "11%" },
                          ].map((m) => (
                            <div key={m.label}>
                              <div className="flex justify-between text-[#B8B1A6]">
                                <span>{m.label}</span>
                                <span className="text-[#EFEAE2]">{m.val}</span>
                              </div>
                              <div className="mt-1 h-1.5 w-full overflow-hidden rounded-full bg-white/10">
                                <div
                                  className="h-full rounded-full bg-[#EFEAE2]/80"
                                  style={{ width: m.pct }}
                                />
                              </div>
                            </div>
                          ))}
                        </div>

                        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[#EAE2D5]/10 pt-3.5">
                          <span className="inline-flex items-center gap-1.5 text-xs text-[#B8B1A6]">
                            <HardDrive className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>
                              Android container:{" "}
                              <strong className="font-medium text-[#EFEAE2]">
                                {androidAwake ? "Active" : "Sleeping (RAM freed)"}
                              </strong>
                            </span>
                          </span>
                          <button
                            type="button"
                            onClick={() => setAndroidAwake((v) => !v)}
                            className="rounded-full border border-[#EAE2D5]/20 px-3 py-1 text-xs font-medium text-[#EFEAE2] transition-colors duration-150 hover:bg-white/[0.08]"
                          >
                            {androidAwake ? "Sleep Waydroid" : "Wake Waydroid"}
                          </button>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
