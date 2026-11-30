"use client";

import Image from "next/image";
import { useState } from "react";

type BootStageId = "limine" | "plymouth" | "tui-review" | "tui-install" | "sddm";

interface BootStage {
  id: BootStageId;
  step: string;
  label: string;
  src: string;
  alt: string;
  summary: string;
  meta: string;
}

const BOOT_STAGES: BootStage[] = [
  {
    id: "limine",
    step: "1",
    label: "Limine UKI",
    src: "/images/boot-limine.webp",
    alt: "Tsukuyomi Bootloader Limine UEFI screen listing Tsukuyomi OS linux-cachyos 7.3.5-2-cachyos",
    summary:
      "UEFI Unified Kernel Images with Limine and bootable Snapper Btrfs snapshots via btrfs-overlayfs.",
    meta: "Limine UEFI · linux-cachyos 7.3.5-2 · Snapper UKI",
  },
  {
    id: "plymouth",
    step: "2",
    label: "Plymouth Splash",
    src: "/images/boot-plymouth.webp",
    alt: "Tsukuyomi Plymouth pure black splash showing 月読 | TSUKUYOMI logo and crimson progress bar",
    summary:
      "Pure black framebuffer splash with vector Tsukuyomi logotype, systemd readout, and LUKS2 passphrase prompt.",
    meta: "kms + plymouth · hybrid terminal readout · #000000",
  },
  {
    id: "tui-review",
    step: "3",
    label: "Installer Plan",
    src: "/images/boot-tui-review.webp",
    alt: "Tsukuyomi Bubble Tea v2 TUI installer Step 8/9 Review Installation Plan showing Btrfs, Snapper, Brave, and Flatpak",
    summary:
      "Guided Bubble Tea v2 TUI installer running inside a lightweight Wayland kiosk (cage + foot) with GPT, Btrfs, LUKS2, browser, and Flatpak selection.",
    meta: "Bubble Tea v2 · Step 8/9 Review · GPT ESP + Btrfs",
  },
  {
    id: "tui-install",
    step: "4",
    label: "Offline Install",
    src: "/images/boot-tui-install.webp",
    alt: "Tsukuyomi TUI installer Step 9/9 installing CachyOS, Ryoku, and CLI tools offline with green ok checkmarks",
    summary:
      "Single-transaction offline pacstrap installing CachyOS, Ryoku desktop, WinBridge, DroidBridge, Limine UKI, and SDDM without requiring internet.",
    meta: "Step 9/9 · 150 validated hardware/browser/Flatpak combos",
  },
  {
    id: "sddm",
    step: "5",
    label: "SDDM Orbital",
    src: "/images/boot-sddm.webp",
    alt: "Clockwork Orbital SDDM Wayland greeter with minimal orbital dial clock and login prompt",
    summary:
      "Wayland weston kiosk greeter with the Clockwork Orbital theme, Bibata-Modern-Classic cursors, and matching tsukuyomi-lock session lockscreen.",
    meta: "SDDM Wayland · weston kiosk · clockwork/orbital",
  },
];

export function BootPipelineSection() {
  const [stageId, setStageId] = useState<BootStageId>("tui-review");
  const activeStage =
    BOOT_STAGES.find((s) => s.id === stageId) ?? BOOT_STAGES[0];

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
              From Power Button to Desktop
            </h2>
            <p className="mt-3 max-w-[62ch] text-pretty text-base leading-relaxed text-[#4B5260]">
              Captured directly from a real UEFI installation. Every boot and
              installer screen shares one Obsidian and Crimson grammar — select
              any stage below to inspect it.
            </p>
          </div>
          <p className="max-w-sm text-sm text-[#505662]">
            {activeStage.summary}
          </p>
        </div>

        {/* Ordered 5-Stage Sequence Selector */}
        <div
          role="tablist"
          aria-label="Tsukuyomi OS boot and installer sequence"
          className="mt-10 grid grid-cols-2 border-y border-[#E5E8EF] sm:grid-cols-5"
        >
          {BOOT_STAGES.map((item) => {
            const active = item.id === stageId;
            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setStageId(item.id)}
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

        {/* Clean Flush Hardware Capture Frame (No fake titlebar) */}
        <div className="os-mockup-frame mt-8 overflow-hidden rounded-[22px] bg-[#060607]">
          <div className="relative aspect-video w-full bg-black">
            <Image
              key={activeStage.id}
              src={activeStage.src}
              alt={activeStage.alt}
              width={1600}
              height={900}
              unoptimized
              className="block h-full w-full object-cover"
            />
          </div>
        </div>

        <div className="mt-4 flex flex-col justify-between gap-2 text-xs text-[#505662] sm:flex-row sm:items-center">
          <span className="font-medium text-[#111318]">
            Stage {activeStage.step} — {activeStage.label}
          </span>
          <span translate="no" className="font-mono text-[#616978]">
            {activeStage.meta}
          </span>
        </div>
      </div>
    </section>
  );
}
