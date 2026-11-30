"use client";

import Image from "next/image";
import { useState } from "react";
import { Check, Lock, ShieldCheck, Terminal } from "lucide-react";

type BootStageId = "limine" | "plymouth" | "tui" | "sddm" | "fetch";

const BOOT_STAGES: {
  id: BootStageId;
  step: string;
  label: string;
  summary: string;
}[] = [
  {
    id: "limine",
    step: "1",
    label: "Limine UKI",
    summary:
      "UEFI Unified Kernel Images with bootable Snapper Btrfs snapshots via btrfs-overlayfs.",
  },
  {
    id: "plymouth",
    step: "2",
    label: "Plymouth",
    summary:
      "Pure black framebuffer splash with vector Tsukuyomi logotype and LUKS2 passphrase prompt.",
  },
  {
    id: "tui",
    step: "3",
    label: "Bubble Tea v2 TUI",
    summary:
      "Wayland kiosk installer (cage + foot) validating UEFI, GPT 2 GiB ESP, Btrfs, LUKS2, and Flatpak.",
  },
  {
    id: "sddm",
    step: "4",
    label: "SDDM Orbital",
    summary:
      "Wayland weston kiosk greeter with Clockwork Orbital theme and Bibata-Modern-Classic cursors.",
  },
  {
    id: "fetch",
    step: "5",
    label: "Hyprland & Fetch",
    summary:
      "First login starts Hyprland 0.57.2, Ryoku shell, tsukuyomi-lock, fish 4.9.3, and Kitty tsukuyomi-fetch.",
  },
];

const LIMINE_ENTRIES = [
  {
    title: "Tsukuyomi OS (Linux 7.3.5-2-cachyos UKI)",
    detail: "Btrfs @ root · quiet splash plymouth.ignore-serial-consoles",
  },
  {
    title: "Snapshot #42 · 2026-11-24 18:10 (Pre-Upgrade)",
    detail: "btrfs-overlayfs read-write rollback snapshot",
  },
  {
    title: "Snapshot #41 · 2026-11-24 11:45 (Pre-Upgrade)",
    detail: "btrfs-overlayfs read-write rollback snapshot",
  },
  {
    title: "EFI Firmware Settings",
    detail: "Reboot directly into UEFI setup",
  },
] as const;

export function BootPipelineSection() {
  const [stage, setStage] = useState<BootStageId>("tui");
  const [selectedLimine, setSelectedLimine] = useState(0);

  const [luksEnabled, setLuksEnabled] = useState(true);
  const [flatpakEnabled, setFlatpakEnabled] = useState(true);
  const [swapGib, setSwapGib] = useState<4 | 8>(4);

  const activeStageObj = BOOT_STAGES.find((s) => s.id === stage) ?? BOOT_STAGES[0];

  return (
    <section
      id="boot"
      aria-labelledby="boot-heading"
      className="border-t border-[#E5E8EF] bg-white"
    >
      <div className="mx-auto max-w-[1200px] px-4 py-24 sm:px-6 lg:px-8 lg:py-32">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <h2
              id="boot-heading"
              className="font-display text-balance text-3xl font-semibold tracking-[-0.025em] text-[#111318] sm:text-4xl"
            >
              From Power Button to Hyprland
            </h2>
            <p className="mt-3 max-w-[62ch] text-pretty text-base leading-relaxed text-[#4B5260]">
              Boot stages share a dedicated Obsidian and Crimson hardware
              palette with no legacy GRUB scripts or heavy Live desktop ISO
              overhead. Select any step to inspect the screen.
            </p>
          </div>
          <p className="max-w-sm text-sm text-[#505662]">
            {activeStageObj.summary}
          </p>
        </div>

        {/* Ordered 5-Stage Sequence Selector */}
        <div
          role="tablist"
          aria-label="Tsukuyomi OS boot sequence"
          className="mt-10 grid grid-cols-2 border-y border-[#E5E8EF] sm:grid-cols-5"
        >
          {BOOT_STAGES.map((item) => {
            const active = item.id === stage;
            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setStage(item.id)}
                className={`flex items-center gap-2.5 border-b-2 px-4 py-4 text-left text-sm transition-colors duration-150 ${
                  active
                    ? "border-[#1D80F5] bg-[#F3F8FF] text-[#111318]"
                    : "border-transparent text-[#505662] hover:bg-[#F6F7FA] hover:text-[#111318]"
                }`}
              >
                <span
                  className={`font-mono text-xs tabular-nums ${
                    active ? "font-semibold text-[#1D80F5]" : "text-[#7A8291]"
                  }`}
                >
                  {item.step}.
                </span>
                <span className="truncate font-medium">{item.label}</span>
              </button>
            );
          })}
        </div>

        {/* Framed Hardware Screen Mockup */}
        <div className="os-mockup-frame mt-8 overflow-hidden rounded-[22px] p-2">
          <div className="overflow-hidden rounded-[16px] bg-[#060607]">
            <div className="flex items-center justify-between border-b border-[#3A2B2B]/80 bg-[#120E0E] px-4 py-2.5 font-mono text-xs text-[#9E978B]">
              <span className="flex items-center gap-2">
                <Terminal className="h-3.5 w-3.5 text-[#C92A2A]" aria-hidden="true" />
                <span translate="no" className="text-[#EFEAE2]">
                  {stage === "limine" && "Limine · UEFI Bootloader"}
                  {stage === "plymouth" && "plymouthd · theme=tsukuyomi"}
                  {stage === "tui" && "tsukuyomi-tui --dry-run · Bubble Tea v2"}
                  {stage === "sddm" && "sddm-greeter-qt6 · weston kiosk · clockwork/orbital"}
                  {stage === "fetch" && "kitty 0.51.1 · fish 4.9.3 · tsukuyomi-fetch"}
                </span>
              </span>
              <span className="hidden tabular-nums sm:inline">1920 × 1080 · UEFI</span>
            </div>

            <div className="min-h-[380px] p-6 sm:p-10">
              {stage === "limine" && (
                <div className="mx-auto max-w-2xl font-mono">
                  <div className="flex items-center justify-between border-b border-[#3A2B2B] pb-3 text-xs text-[#8C857A]">
                    <span className="font-semibold tracking-widest text-[#C92A2A]">
                      TSUKUYOMI BOOTLOADER
                    </span>
                    <span>timeout: 5s</span>
                  </div>
                  <div className="mt-4 space-y-1.5">
                    {LIMINE_ENTRIES.map((entry, idx) => (
                      <button
                        key={entry.title}
                        type="button"
                        onClick={() => setSelectedLimine(idx)}
                        className={`flex w-full flex-col rounded-md px-3.5 py-2.5 text-left transition-colors duration-150 ${
                          selectedLimine === idx
                            ? "bg-[#C92A2A] text-[#F7F5F0]"
                            : "text-[#EAE2D5] hover:bg-[#120E0E]"
                        }`}
                      >
                        <span className="text-sm font-medium">{entry.title}</span>
                        <span
                          className={`mt-0.5 text-xs ${
                            selectedLimine === idx ? "text-[#F7F5F0]/85" : "text-[#8C857A]"
                          }`}
                        >
                          {entry.detail}
                        </span>
                      </button>
                    ))}
                  </div>
                  <p className="mt-6 text-xs text-[#8C857A]">
                    Press Enter to boot the selected UKI or roll back to an
                    automatic Snapper pre-upgrade snapshot.
                  </p>
                </div>
              )}

              {stage === "plymouth" && (
                <div className="flex min-h-[300px] flex-col items-center justify-center bg-black px-4 py-10 text-center">
                  <Image
                    src="/images/plymouth-logo.png"
                    alt="Tsukuyomi OS Plymouth boot logo"
                    width={384}
                    height={67}
                    className="h-auto w-72 sm:w-96"
                  />
                  <div className="mt-10 h-1 w-64 overflow-hidden rounded-full bg-[#241B1B]">
                    <div className="h-full w-3/4 rounded-full bg-[#C92A2A]" />
                  </div>
                  <p className="mt-4 font-mono text-xs text-[#8C857A]">
                    kms → plymouth → encrypt (LUKS2) → btrfs-overlayfs
                  </p>
                </div>
              )}

              {stage === "tui" && (
                <div className="grid grid-cols-1 gap-8 font-mono text-xs lg:grid-cols-12">
                  <div className="space-y-4 lg:col-span-6">
                    <div className="border-b border-[#3A2B2B] pb-2.5 text-sm font-semibold text-[#EAE2D5]">
                      Guided Disk &amp; Package Plan
                    </div>

                    <div className="space-y-2.5">
                      <button
                        type="button"
                        onClick={() => setLuksEnabled((v) => !v)}
                        aria-pressed={luksEnabled}
                        className="flex w-full items-center justify-between rounded-lg border border-[#3A2B2B] bg-[#120E0E] px-3.5 py-3 text-left transition-colors duration-150 hover:border-[#C92A2A]/70"
                      >
                        <span className="flex items-center gap-2 text-[#EAE2D5]">
                          <Lock className="h-3.5 w-3.5 text-[#C92A2A]" aria-hidden="true" />
                          <span>LUKS2 Full-Disk Encryption</span>
                        </span>
                        <span className={luksEnabled ? "text-[#EAE2D5]" : "text-[#8C857A]"}>
                          [{luksEnabled ? "x" : " "}]
                        </span>
                      </button>

                      <button
                        type="button"
                        onClick={() => setFlatpakEnabled((v) => !v)}
                        aria-pressed={flatpakEnabled}
                        className="flex w-full items-center justify-between rounded-lg border border-[#3A2B2B] bg-[#120E0E] px-3.5 py-3 text-left transition-colors duration-150 hover:border-[#C92A2A]/70"
                      >
                        <span className="flex items-center gap-2 text-[#EAE2D5]">
                          <ShieldCheck
                            className="h-3.5 w-3.5 text-[#C92A2A]"
                            aria-hidden="true"
                          />
                          <span>Install Flatpak + Register Flathub</span>
                        </span>
                        <span className={flatpakEnabled ? "text-[#EAE2D5]" : "text-[#8C857A]"}>
                          [{flatpakEnabled ? "x" : " "}]
                        </span>
                      </button>

                      <div className="flex items-center justify-between rounded-lg border border-[#3A2B2B] bg-[#120E0E] px-3.5 py-2.5">
                        <span className="text-[#EAE2D5]">Swapfile Size (@swap)</span>
                        <div className="flex items-center gap-1.5">
                          {([4, 8] as const).map((sz) => (
                            <button
                              key={sz}
                              type="button"
                              onClick={() => setSwapGib(sz)}
                              aria-pressed={swapGib === sz}
                              className={`rounded px-2.5 py-1 tabular-nums transition-colors duration-150 ${
                                swapGib === sz
                                  ? "bg-[#C92A2A] text-[#F7F5F0]"
                                  : "text-[#8C857A] hover:text-[#EAE2D5]"
                              }`}
                            >
                              {sz}&nbsp;GiB
                            </button>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="rounded-xl border border-[#3A2B2B] bg-[#120E0E] p-5 lg:col-span-6">
                    <div className="flex items-center justify-between border-b border-[#3A2B2B] pb-2.5">
                      <span className="font-semibold text-[#C92A2A]">
                        REVIEW · PREFLIGHT PASSED
                      </span>
                      <span className="inline-flex items-center gap-1 text-[#EAE2D5]">
                        <Check className="h-3.5 w-3.5 text-[#C92A2A]" aria-hidden="true" />
                        UEFI 64-bit
                      </span>
                    </div>

                    <dl className="mt-3.5 space-y-2 text-xs tabular-nums">
                      <div className="flex justify-between gap-4">
                        <dt className="text-[#8C857A]">Partition 1 (ESP)</dt>
                        <dd className="text-right text-[#EAE2D5]">
                          2&nbsp;GiB FAT32 · fmask=0077
                        </dd>
                      </div>
                      <div className="flex justify-between gap-4">
                        <dt className="text-[#8C857A]">Partition 2 (Root)</dt>
                        <dd className="text-right text-[#EAE2D5]">
                          {luksEnabled ? "LUKS2 → Btrfs" : "Btrfs"} (@, @home, @swap)
                        </dd>
                      </div>
                      <div className="flex justify-between gap-4">
                        <dt className="text-[#8C857A]">Snapshots / Swap</dt>
                        <dd className="text-right text-[#EAE2D5]">
                          Snapper Limine · {swapGib}&nbsp;GiB swapfile
                        </dd>
                      </div>
                      <div className="flex justify-between gap-4">
                        <dt className="text-[#8C857A]">Software Repo</dt>
                        <dd className="text-right text-[#EAE2D5]">
                          Offline (150 combos)
                          {flatpakEnabled ? " + Flathub" : ""}
                        </dd>
                      </div>
                      <div className="flex justify-between gap-4">
                        <dt className="text-[#8C857A]">Compatibility</dt>
                        <dd className="text-right text-[#EAE2D5]">
                          WinBridge + DroidBridge offline
                        </dd>
                      </div>
                    </dl>
                  </div>
                </div>
              )}

              {stage === "sddm" && (
                <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
                  <div className="lg:col-span-6">
                    <div className="overflow-hidden rounded-xl border border-[#3A2B2B] bg-black">
                      <Image
                        src="/images/clockwork-orbital.webp"
                        alt="Clockwork Orbital SDDM and session lockscreen theme preview"
                        width={640}
                        height={360}
                        className="h-auto w-full object-cover"
                      />
                    </div>
                  </div>
                  <div className="space-y-4 lg:col-span-6">
                    <h3 className="text-xl font-semibold text-[#EFEAE2]">
                      Clockwork Orbital Greeter &amp; Session Lock
                    </h3>
                    <p className="text-sm leading-relaxed text-[#B8B1A6]">
                      SDDM boots inside a dedicated Wayland{" "}
                      <code translate="no" className="font-mono text-[#EFEAE2]">
                        weston
                      </code>{" "}
                      kiosk guarded by{" "}
                      <code translate="no" className="font-mono text-[#EFEAE2]">
                        tsukuyomi-greeter-guard.service
                      </code>
                      . After login,{" "}
                      <code translate="no" className="font-mono text-[#EFEAE2]">
                        tsukuyomi-lock
                      </code>{" "}
                      uses native{" "}
                      <code translate="no" className="font-mono text-[#EFEAE2]">
                        WlSessionLock
                      </code>{" "}
                      with local PAM authentication and falls back cleanly to
                      Clockwork Orbital.
                    </p>
                  </div>
                </div>
              )}

              {stage === "fetch" && (
                <div className="overflow-hidden rounded-xl border border-[#3A2B2B] bg-black">
                  <Image
                    src="/images/shot-fastfetch-2k.webp"
                    alt="Real Kitty terminal capture running tsukuyomi-fetch on Tsukuyomi OS"
                    width={2048}
                    height={1150}
                    unoptimized
                    className="h-auto w-full object-cover"
                  />
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
