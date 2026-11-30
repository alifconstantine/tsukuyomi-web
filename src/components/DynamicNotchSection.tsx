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
    name: "QS Bar Islands & 13-Tab Dynamic Notch",
    detail:
      "Three-pill frosted top bar whose center island morphs on demand across Home, Music, Calendar, To-Do, Timer, Notifications, Clipboard, Files, Translate, Teleprompter, Weather, Health, and System.",
  },
  {
    name: "Tsukuyomi Hub & Store",
    detail:
      "Unified desktop control center for Theme & Accent, Bar Studio, Dock Stage Editor, Lockscreen, and Compatibility — paired with 5 Subshells, 19 Bar Styles, Flatpak/Flathub Apps, and Compat Add-ons.",
  },
  {
    name: "Tsukuyomi Wallpapers (ryogami) & Monitor",
    detail:
      "Press Super+W to browse 26 offline wallpapers by colour with Space preview and Enter apply. Open Tsukuyomi Monitor for Processes, Performance, LUKS/Btrfs storage, and GPU telemetry.",
  },
  {
    name: "Automatic Software Renderer Fallback",
    detail:
      "When running inside a VM or on llvmpipe, TSUKUYOMI_SOFTWARE_RENDERER=1 disables FBO blur passes and heavy transitions from frame one so input stays crisp.",
  },
] as const;

export function DynamicNotchSection() {
  const [activeTab, setActiveTab] = useState<NotchTabId>("home");

  const [wifiOn, setWifiOn] = useState(true);
  const [btOn, setBtOn] = useState(true);
  const [focusOn, setFocusOn] = useState(false);
  const [coffeeOn, setCoffeeOn] = useState(true);
  const [brightness, setBrightness] = useState(100);
  const [volume, setVolume] = useState(100);
  const [musicPlaying, setMusicPlaying] = useState(true);
  const [selectedFile, setSelectedFile] = useState<"exe" | "apk" | "tar">("exe");
  const [secondsLeft, setSecondsLeft] = useState(25 * 60);
  const [timerRunning, setTimerRunning] = useState(false);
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
      className="border-t border-[#E5E8EF] bg-white"
    >
      <div className="mx-auto max-w-[1200px] px-4 py-24 sm:px-6 lg:px-8 lg:py-32">
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-12 lg:items-start lg:gap-12">
          {/* Left Editorial Column (Pure hairline rows, zero cards) */}
          <div className="lg:col-span-5">
            <h2
              id="desktop-heading"
              className="font-display text-balance text-3xl font-semibold tracking-[-0.025em] text-[#111318] sm:text-4xl"
            >
              Dynamic Notch and the Ryoku Desktop
            </h2>
            <p className="mt-4 max-w-[54ch] text-pretty text-base leading-relaxed text-[#4B5260]">
              Every desktop utility stays tucked inside one expandable pill at
              the top of the screen. Only the active module mounts at runtime,
              keeping background RAM usage lean.
            </p>

            <dl className="mt-10 divide-y divide-[#E5E8EF] border-y border-[#E5E8EF]">
              {SHELL_MODULES.map((mod) => (
                <div key={mod.name} className="py-5">
                  <dt className="text-[15px] font-semibold text-[#111318]">
                    {mod.name}
                  </dt>
                  <dd className="mt-1.5 text-sm leading-relaxed text-[#505662]">
                    {mod.detail}
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          {/* Right Live Interactive Dynamic Notch Floating Over Cloud Valley */}
          <div className="lg:col-span-7">
            <div className="os-mockup-frame relative overflow-hidden rounded-[24px]">
              {/* Real Cloud Valley wallpaper matching the live desktop screenshot */}
              <div className="pointer-events-none absolute inset-0">
                <Image
                  src="/images/cloud-valley.webp"
                  alt=""
                  fill
                  sizes="(min-width: 1024px) 58vw, 100vw"
                  className="object-cover object-center"
                />
                <div className="absolute inset-0 bg-gradient-to-b from-[#0E1E36]/35 via-transparent to-[#0E1E36]/45" />
              </div>

              {/* Simulated QS Bar Islands Top Strip */}
              <div className="relative z-10 flex items-center justify-between px-4 pt-3.5">
                <div className="flex items-center gap-2 rounded-full border border-white/15 bg-[#161618]/85 px-3 py-1 font-mono text-[11px] text-[#EFEAE2] backdrop-blur-md">
                  <span className="h-2 w-2 rounded-full bg-[#EFEAE2]" aria-hidden="true" />
                  <span translate="no">WS 1 · Hyprland</span>
                </div>
                <div className="hidden rounded-full border border-white/15 bg-[#161618]/85 px-3 py-1 font-mono text-[11px] text-[#EFEAE2] tabular-nums backdrop-blur-md sm:inline-flex">
                  100% · 19% RAM
                </div>
              </div>

              {/* Interactive Dynamic Notch Panel (mirrors real shot-desktop-notch.jpg) */}
              <div className="relative z-10 px-4 pt-5 pb-12 sm:px-8 sm:pt-6 sm:pb-16">
                <div className="mx-auto max-w-[540px] rounded-[22px] border border-white/14 bg-[#171719]/92 p-5 text-[#EFEAE2] shadow-[0_28px_60px_-14px_rgba(0,0,0,0.68)] backdrop-blur-xl">
                  <div className="flex items-center justify-between gap-2 border-b border-white/10 pb-3.5">
                    <button
                      type="button"
                      onClick={goPrev}
                      aria-label="Previous Notch tab"
                      className="rounded-lg p-1.5 text-[#A1A1AA] transition-colors duration-150 hover:bg-white/10 hover:text-white"
                    >
                      <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                    </button>

                    <div
                      role="tablist"
                      aria-label="Dynamic Notch interactive modules"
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
                                ? "bg-[#EFEAE2] text-[#111318]"
                                : "text-[#C2C0BC] hover:bg-white/10 hover:text-white"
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
                      className="rounded-lg p-1.5 text-[#A1A1AA] transition-colors duration-150 hover:bg-white/10 hover:text-white"
                    >
                      <ChevronRight className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </div>

                  <div className="mt-4 min-h-[228px]">
                    {activeTab === "home" && (
                      <div className="space-y-4">
                        <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
                          <button
                            type="button"
                            onClick={() => setWifiOn((v) => !v)}
                            aria-pressed={wifiOn}
                            className={`flex h-12 items-center justify-center gap-2 rounded-xl border px-3 text-xs font-medium transition-colors duration-150 ${
                              wifiOn
                                ? "border-white/25 bg-white/14 text-white"
                                : "border-white/10 bg-white/[0.04] text-[#9E9B95]"
                            }`}
                          >
                            <Wifi className="h-4 w-4 shrink-0" aria-hidden="true" />
                            <span>Wi-Fi</span>
                          </button>

                          <button
                            type="button"
                            onClick={() => setBtOn((v) => !v)}
                            aria-pressed={btOn}
                            className={`flex h-12 items-center justify-center gap-2 rounded-xl border px-3 text-xs font-medium transition-colors duration-150 ${
                              btOn
                                ? "border-white/25 bg-white/14 text-white"
                                : "border-white/10 bg-white/[0.04] text-[#9E9B95]"
                            }`}
                          >
                            <Bluetooth className="h-4 w-4 shrink-0" aria-hidden="true" />
                            <span>Bluetooth</span>
                          </button>

                          <button
                            type="button"
                            onClick={() => setFocusOn((v) => !v)}
                            aria-pressed={focusOn}
                            className={`flex h-12 items-center justify-center gap-2 rounded-xl border px-3 text-xs font-medium transition-colors duration-150 ${
                              focusOn
                                ? "border-[#C92A2A]/70 bg-[#C92A2A]/28 text-white"
                                : "border-white/10 bg-white/[0.04] text-[#9E9B95]"
                            }`}
                          >
                            <BellOff className="h-4 w-4 shrink-0" aria-hidden="true" />
                            <span>Focus</span>
                          </button>

                          <button
                            type="button"
                            onClick={() => setCoffeeOn((v) => !v)}
                            aria-pressed={coffeeOn}
                            className={`flex h-12 items-center justify-center gap-2 rounded-xl border px-3 text-xs font-medium transition-colors duration-150 ${
                              coffeeOn
                                ? "border-[#E09F3E]/60 bg-[#E09F3E]/20 text-[#FCE0A6]"
                                : "border-white/10 bg-white/[0.04] text-[#9E9B95]"
                            }`}
                          >
                            <Coffee className="h-4 w-4 shrink-0" aria-hidden="true" />
                            <span>Coffee</span>
                          </button>
                        </div>

                        <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                          <label className="flex items-center gap-2.5 rounded-xl border border-white/10 bg-white/[0.06] px-3 py-2.5 text-xs text-[#D4D2CE]">
                            <Sun className="h-4 w-4 shrink-0 text-white" aria-hidden="true" />
                            <input
                              type="range"
                              min={10}
                              max={100}
                              aria-label="Display brightness"
                              value={brightness}
                              onChange={(e) => setBrightness(Number(e.target.value))}
                              className="h-1.5 flex-1 cursor-pointer accent-[#EFEAE2]"
                            />
                            <span className="w-9 text-right font-mono text-white tabular-nums">
                              {brightness}%
                            </span>
                          </label>

                          <label className="flex items-center gap-2.5 rounded-xl border border-white/10 bg-white/[0.06] px-3 py-2.5 text-xs text-[#D4D2CE]">
                            <Volume2 className="h-4 w-4 shrink-0 text-white" aria-hidden="true" />
                            <input
                              type="range"
                              min={0}
                              max={100}
                              aria-label="Sound volume"
                              value={volume}
                              onChange={(e) => setVolume(Number(e.target.value))}
                              className="h-1.5 flex-1 cursor-pointer accent-[#EFEAE2]"
                            />
                            <span className="w-9 text-right font-mono text-white tabular-nums">
                              {volume}%
                            </span>
                          </label>
                        </div>

                        <div className="flex items-center justify-between pt-1 font-mono text-[11px] text-[#A8A59E]">
                          <span>Try clicking toggles and sliders above</span>
                          <span translate="no">~/.config/ryoku/notch.json</span>
                        </div>
                      </div>
                    )}

                    {activeTab === "music" && (
                      <div className="flex flex-col gap-5 sm:flex-row sm:items-center">
                        <div className="relative h-32 w-32 shrink-0 overflow-hidden rounded-2xl border border-white/15">
                          <Image
                            src="/images/crimson-headphones.webp"
                            alt="Now playing cover inside Dynamic Notch"
                            width={128}
                            height={128}
                            className="h-full w-full object-cover"
                          />
                        </div>
                        <div className="min-w-0 flex-1">
                          <p className="truncate text-lg font-semibold text-white">
                            Cloud Valley Drift
                          </p>
                          <p className="text-xs text-[#A8A59E]">
                            PipeWire · MPRIS · Synced LRCLIB Lyrics
                          </p>
                          <p className="mt-3 border-l-2 border-[#C92A2A] pl-3 text-xs leading-relaxed text-[#E2DFD9]">
                            “Built to stay quiet until you reach for it.”
                          </p>
                          <div className="mt-4 flex items-center gap-3">
                            <button
                              type="button"
                              onClick={() => setMusicPlaying((v) => !v)}
                              aria-label={musicPlaying ? "Pause preview music" : "Play preview music"}
                              className="inline-flex items-center gap-1.5 rounded-full bg-[#EFEAE2] px-4 py-1.5 text-xs font-semibold text-[#111318] transition-opacity duration-150 hover:opacity-90"
                            >
                              {musicPlaying ? (
                                <Pause className="h-3.5 w-3.5" aria-hidden="true" />
                              ) : (
                                <Play className="h-3.5 w-3.5" aria-hidden="true" />
                              )}
                              <span>{musicPlaying ? "Playing" : "Paused"}</span>
                            </button>
                            <span className="font-mono text-xs text-[#A8A59E] tabular-nums">
                              02:14 / 03:42
                            </span>
                          </div>
                        </div>
                      </div>
                    )}

                    {activeTab === "files" && (
                      <div className="space-y-3.5">
                        <div className="flex items-center justify-between text-xs">
                          <span className="font-medium text-white">
                            Shelf Dropzone
                          </span>
                          <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-[#A8A59E]">
                            <UploadCloud className="h-3.5 w-3.5" aria-hidden="true" />
                            rclone Google Drive ready
                          </span>
                        </div>

                        <div className="divide-y divide-white/10 rounded-xl border border-white/10 bg-white/[0.04]">
                          {[
                            {
                              id: "exe" as const,
                              name: "npp.8.7.Installer.x64.exe",
                              meta: "4.6 MiB · Win32 Setup",
                            },
                            {
                              id: "apk" as const,
                              name: "AuroraStore-4.6.2.apk",
                              meta: "8.9 MiB · Android APK",
                            },
                            {
                              id: "tar" as const,
                              name: "project-backup.tar.zst",
                              meta: "142 MiB · Archive",
                            },
                          ].map((f) => (
                            <button
                              key={f.id}
                              type="button"
                              onClick={() => setSelectedFile(f.id)}
                              className={`flex w-full items-center justify-between px-3.5 py-2.5 text-left text-xs transition-colors duration-150 ${
                                selectedFile === f.id
                                  ? "bg-white/12 text-white"
                                  : "text-[#C2C0BC] hover:bg-white/[0.06]"
                              }`}
                            >
                              <span className="flex min-w-0 items-center gap-2.5">
                                <FileArchive
                                  className="h-4 w-4 shrink-0 text-[#A8A59E]"
                                  aria-hidden="true"
                                />
                                <span translate="no" className="truncate font-mono">
                                  {f.name}
                                </span>
                              </span>
                              <span className="ml-2 shrink-0 text-[11px] text-[#A8A59E]">
                                {f.meta}
                              </span>
                            </button>
                          ))}
                        </div>

                        <div className="flex flex-wrap items-center gap-2">
                          <span className="inline-flex items-center rounded-full bg-[#C92A2A] px-3 py-1 text-xs font-semibold text-white">
                            {selectedFile === "exe"
                              ? "Install App · WinBridge"
                              : selectedFile === "apk"
                                ? "Install App · DroidBridge"
                                : "Extract Archive"}
                          </span>
                          <span className="rounded-full border border-white/15 px-3 py-1 text-xs text-[#D4D2CE]">
                            Compress
                          </span>
                          <span className="rounded-full border border-white/15 px-3 py-1 text-xs text-[#D4D2CE]">
                            Convert
                          </span>
                          <span className="rounded-full border border-white/15 px-3 py-1 text-xs text-[#D4D2CE]">
                            GDrive
                          </span>
                        </div>
                      </div>
                    )}

                    {activeTab === "timer" && (
                      <div className="flex flex-col items-center justify-center py-5 text-center">
                        <span className="font-mono text-xs text-[#A8A59E]">
                          Pomodoro Focus · Cycle 1 of 4
                        </span>
                        <div className="mt-2 font-mono text-5xl font-semibold tracking-tight text-white tabular-nums">
                          {mm}:{ss}
                        </div>
                        <div className="mt-5 flex items-center gap-2.5">
                          <button
                            type="button"
                            onClick={() => setTimerRunning((v) => !v)}
                            className="inline-flex items-center gap-1.5 rounded-full bg-[#C92A2A] px-5 py-2 text-xs font-semibold text-white transition-colors duration-150 hover:bg-[#DC3838]"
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
                            className="inline-flex items-center gap-1.5 rounded-full border border-white/20 px-4 py-2 text-xs font-medium text-white transition-colors duration-150 hover:bg-white/10"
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
                            { label: "CPU (Linux 7.3.5-2-cachyos)", val: "14%", pct: "14%" },
                            { label: "RAM (Btrfs + zram)", val: "1.69 / 7.68 GiB", pct: "22%" },
                            { label: "Disk (Btrfs root)", val: "11.22 / 38.00 GiB", pct: "30%" },
                          ].map((m) => (
                            <div key={m.label}>
                              <div className="flex justify-between text-[#C2C0BC]">
                                <span>{m.label}</span>
                                <span className="text-white">{m.val}</span>
                              </div>
                              <div className="mt-1 h-1.5 w-full overflow-hidden rounded-full bg-white/12">
                                <div
                                  className="h-full rounded-full bg-[#EFEAE2]"
                                  style={{ width: m.pct }}
                                />
                              </div>
                            </div>
                          ))}
                        </div>

                        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-white/10 pt-3.5">
                          <span className="inline-flex items-center gap-1.5 text-xs text-[#C2C0BC]">
                            <HardDrive className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>
                              Android container:{" "}
                              <strong className="font-medium text-white">
                                {androidAwake ? "Active" : "Sleeping (RAM freed)"}
                              </strong>
                            </span>
                          </span>
                          <button
                            type="button"
                            onClick={() => setAndroidAwake((v) => !v)}
                            className="rounded-full border border-white/20 px-3 py-1 text-xs font-medium text-white transition-colors duration-150 hover:bg-white/10"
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
