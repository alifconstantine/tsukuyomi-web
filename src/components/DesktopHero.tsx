"use client";

import Image from "next/image";
import { useState } from "react";
import {
  ChevronLeft,
  ChevronRight,
  Download,
  Image as ImageIcon,
  LayoutGrid,
  Monitor,
  SlidersHorizontal,
  Terminal,
} from "lucide-react";
import { DEMO_SHOTS, RELEASE } from "@/lib/release";

const TILE_ICONS = [
  Monitor,
  LayoutGrid,
  SlidersHorizontal,
  ImageIcon,
  Terminal,
] as const;

export function DesktopHero() {
  const [activeIdx, setActiveIdx] = useState(0);
  const activeShot = DEMO_SHOTS[activeIdx];

  const goPrev = () =>
    setActiveIdx((i) => (i - 1 + DEMO_SHOTS.length) % DEMO_SHOTS.length);
  const goNext = () => setActiveIdx((i) => (i + 1) % DEMO_SHOTS.length);

  return (
    <section
      id="top"
      aria-label="Tsukuyomi OS overview and interactive desktop showcase"
      className="hero-sky-canvas relative overflow-hidden pt-28 pb-16 sm:pt-32 lg:pt-36 lg:pb-24"
    >
      {/* Subtle Cloud Valley atmospheric texture blended into the sky */}
      <div className="pointer-events-none absolute inset-x-0 top-0 h-[760px] overflow-hidden">
        <Image
          src="/images/cloud-valley.webp"
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover object-top opacity-[0.14] mix-blend-soft-light"
        />
      </div>

      <div className="relative z-10 mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        {/* Centered Editorial Thesis */}
        <div className="mx-auto max-w-2xl text-center">
          <h1 className="font-display text-balance text-5xl font-semibold tracking-[-0.025em] text-white sm:text-6xl lg:text-[4.5rem] lg:leading-[1.05]">
            Tsukuyomi OS
          </h1>

          <p className="mx-auto mt-5 max-w-[54ch] text-pretty text-base leading-relaxed text-white/92 sm:text-lg">
            CachyOS and Hyprland paired with a 13-tab Dynamic Notch, Tsukuyomi
            Store, Limine UKI snapshots, and offline Windows and Android
            runtimes in one{" "}
            <span className="font-mono text-[0.95em] tabular-nums">
              {RELEASE.isoSize}
            </span>{" "}
            ISO.
          </p>

          {/* Primary Crisp White Download Pill (reference composition) */}
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <a
              href={RELEASE.urls.sourceforgeIso}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-12 items-center gap-2.5 rounded-full bg-white px-7 text-sm font-semibold text-[#111318] shadow-[0_14px_34px_-10px_rgba(10,44,112,0.38)] transition-colors duration-150 hover:bg-[#F3F6FB]"
            >
              <Download className="h-4 w-4 text-[#111318]" aria-hidden="true" />
              <span>Download Tsukuyomi OS</span>
              <span
                translate="no"
                className="ml-0.5 rounded-full bg-[#EFF2F7] px-2 py-0.5 font-mono text-[11px] font-medium text-[#4B5260] tabular-nums"
              >
                {RELEASE.version}
              </span>
            </a>

            <a
              href={RELEASE.urls.githubOsRelease}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-12 items-center gap-2 rounded-full border border-white/35 bg-white/14 px-6 text-sm font-medium text-white backdrop-blur-md transition-colors duration-150 hover:bg-white/24"
            >
              <span>Release Notes</span>
            </a>
          </div>

          {/* 5 Translucent Sky-Glass Switcher Tiles (controls the live mockup below) */}
          <div
            role="tablist"
            aria-label="Switch Tsukuyomi OS demo screenshot"
            className="mt-8 inline-flex flex-wrap items-center justify-center gap-2.5 sm:gap-3"
          >
            {DEMO_SHOTS.map((shot, idx) => {
              const Icon = TILE_ICONS[idx];
              const active = idx === activeIdx;
              return (
                <button
                  key={shot.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveIdx(idx)}
                  className={`flex h-[68px] w-[78px] flex-col items-center justify-center gap-1.5 rounded-2xl px-2 text-[11px] font-medium transition-transform duration-150 hover:-translate-y-0.5 sm:h-[72px] sm:w-[84px] ${
                    active
                      ? "sky-tile-active text-[#111318]"
                      : "sky-tile text-white/92 hover:bg-[#154FA8]/46"
                  }`}
                >
                  <Icon
                    className={`h-[19px] w-[19px] ${
                      active ? "text-[#1D80F5]" : "text-white"
                    }`}
                    aria-hidden="true"
                  />
                  <span className="whitespace-nowrap">{shot.shortLabel}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Giant Elevated Light Window Mockup Frame displaying real Tsukuyomi OS captures */}
        <div className="os-mockup-frame mx-auto mt-12 max-w-[1080px] overflow-hidden rounded-[22px]">
          {/* Clean Light Window Top Bar */}
          <div className="flex items-center justify-between gap-4 border-b border-[#E8EBF2] bg-[#FAFBFD] px-4 py-3 sm:px-5">
            <div className="flex items-center gap-2" aria-hidden="true">
              <span className="h-3 w-3 rounded-full bg-[#FF5F56]" />
              <span className="h-3 w-3 rounded-full bg-[#FFBD2E]" />
              <span className="h-3 w-3 rounded-full bg-[#27C93F]" />
            </div>

            <div
              translate="no"
              className="truncate font-mono text-xs text-[#505662]"
            >
              {activeShot.windowTitle}
            </div>

            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={goPrev}
                aria-label="Previous OS screenshot"
                className="rounded-md p-1 text-[#505662] transition-colors duration-150 hover:bg-black/[0.05] hover:text-[#111318]"
              >
                <ChevronLeft className="h-4 w-4" aria-hidden="true" />
              </button>
              <span className="min-w-[36px] text-center font-mono text-[11px] text-[#616978] tabular-nums">
                {activeIdx + 1}/{DEMO_SHOTS.length}
              </span>
              <button
                type="button"
                onClick={goNext}
                aria-label="Next OS screenshot"
                className="rounded-md p-1 text-[#505662] transition-colors duration-150 hover:bg-black/[0.05] hover:text-[#111318]"
              >
                <ChevronRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>

          {/* Crisp 16:9 Real OS Capture Viewport */}
          <div className="relative aspect-video w-full bg-[#0E1014]">
            <Image
              key={activeShot.id}
              src={activeShot.src}
              alt={activeShot.alt}
              width={1024}
              height={576}
              priority
              sizes="(min-width: 1120px) 1080px, 94vw"
              className="h-full w-full object-cover"
            />
          </div>

          {/* Integrated Hairline Caption & Real Spec Bar (No Cards) */}
          <div className="bg-white px-5 py-4 sm:px-6">
            <div className="flex flex-col justify-between gap-2 border-b border-[#EBEEF4] pb-3.5 sm:flex-row sm:items-baseline">
              <p className="text-sm font-semibold text-[#111318]">
                {activeShot.title}
              </p>
              <p className="max-w-xl text-xs leading-relaxed text-[#505662]">
                {activeShot.caption}
              </p>
            </div>

            <dl className="mt-3.5 grid grid-cols-2 gap-x-6 gap-y-2.5 sm:grid-cols-4">
              {activeShot.specs.map((spec) => (
                <div key={spec.label}>
                  <dt className="text-[11px] font-medium text-[#616978]">
                    {spec.label}
                  </dt>
                  <dd
                    translate="no"
                    className="mt-0.5 truncate font-mono text-xs font-medium text-[#111318]"
                  >
                    {spec.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}
