import Image from "next/image";
import { Download } from "lucide-react";
import { HERO_PREVIEW, RELEASE } from "@/lib/release";

export function DesktopHero() {
  return (
    <section
      id="top"
      aria-label="Tsukuyomi OS overview"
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

          {/* Primary Crisp White Download Pill */}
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
        </div>

        {/* Single Iconic Elevated Light Window Mockup (Image 2 — 2K Upscaled) */}
        <div className="os-mockup-frame mx-auto mt-12 max-w-[1080px] overflow-hidden rounded-[22px]">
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
              {HERO_PREVIEW.windowTitle}
            </div>

            <span
              translate="no"
              className="font-mono text-[11px] text-[#616978] tabular-nums"
            >
              {RELEASE.version}
            </span>
          </div>

          <div className="relative aspect-video w-full bg-[#0E1014]">
            <Image
              src={HERO_PREVIEW.src}
              alt={HERO_PREVIEW.alt}
              width={2048}
              height={1152}
              priority
              unoptimized
              className="h-full w-full object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
