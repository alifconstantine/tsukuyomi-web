"use client";

import Image from "next/image";
import { useState } from "react";
import {
  ArrowUpRight,
  Check,
  Copy,
  Download,
  GitBranch,
  ShieldCheck,
} from "lucide-react";
import { RELEASE, SYSTEM_REQUIREMENTS } from "@/lib/release";

const INSTALL_STEPS = [
  {
    step: "1",
    title: "Download ISO",
    detail: "Fetch the 5.7\u00A0GiB offline ISO from SourceForge.",
  },
  {
    step: "2",
    title: "Verify SHA-256",
    detail: "Check integrity with sha256sum -c before flashing.",
  },
  {
    step: "3",
    title: "Flash 8\u00A0GB+ USB",
    detail: "Write using Ventoy, dd, Rufus (DD mode), or Etcher.",
  },
  {
    step: "4",
    title: "Boot UEFI & Install",
    detail: "Disable Secure Boot, boot UEFI, and run tsukuyomi-tui.",
  },
] as const;

export function SpecsAndDownload() {
  const [copied, setCopied] = useState(false);

  const handleCopySha = async () => {
    try {
      await navigator.clipboard.writeText(
        `${RELEASE.sha256}  ${RELEASE.isoFilename}`
      );
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    } catch {
      setCopied(false);
    }
  };

  return (
    <>
      {/* System Requirements: Pure Semantic Table (Zero Cards) */}
      <section
        id="specs"
        aria-labelledby="specs-heading"
        className="border-t border-[#E5E8EF] bg-[#F6F7FA]"
      >
        <div className="mx-auto max-w-[1200px] px-4 py-24 sm:px-6 lg:px-8 lg:py-32">
          <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
            <div>
              <h2
                id="specs-heading"
                className="font-display text-balance text-3xl font-semibold tracking-[-0.025em] text-[#111318] sm:text-4xl"
              >
                System Requirements
              </h2>
              <p className="mt-3 max-w-[64ch] text-pretty text-base leading-relaxed text-[#4B5260]">
                Target hardware requirements for installing and running
                Tsukuyomi OS {RELEASE.version} offline. Virtual machines boot
                with VirtIO-GL or automatic{" "}
                <code translate="no" className="font-mono text-[#111318]">
                  llvmpipe
                </code>{" "}
                degradation.
              </p>
            </div>
            <p className="font-mono text-xs text-[#616978]">
              Verified on bare metal &amp; QEMU UEFI (OVMF)
            </p>
          </div>

          <div className="mt-10 overflow-x-auto border-y border-[#DFE3EC] bg-white">
            <table className="w-full min-w-[680px] border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-[#DFE3EC] bg-[#FAFBFD] font-mono text-xs text-[#616978] uppercase">
                  <th scope="col" className="py-3.5 pr-6 pl-4 font-medium">
                    Component
                  </th>
                  <th scope="col" className="py-3.5 pr-6 font-medium">
                    Minimum
                  </th>
                  <th scope="col" className="py-3.5 pr-6 font-medium">
                    Recommended
                  </th>
                  <th scope="col" className="py-3.5 pr-4 font-medium">
                    Notes
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#EBEEF4]">
                {SYSTEM_REQUIREMENTS.map((row) => (
                  <tr
                    key={row.component}
                    className="transition-colors duration-150 hover:bg-[#F8FAFD]"
                  >
                    <th
                      scope="row"
                      className="py-4 pr-6 pl-4 align-top font-semibold text-[#111318]"
                    >
                      {row.component}
                    </th>
                    <td className="py-4 pr-6 align-top font-mono text-xs text-[#4B5260] tabular-nums">
                      {row.minimum}
                    </td>
                    <td className="py-4 pr-6 align-top font-mono text-xs font-medium text-[#111318] tabular-nums">
                      {row.recommended}
                    </td>
                    <td className="py-4 pr-4 align-top text-xs leading-relaxed text-[#505662]">
                      {row.notes}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Download Band (Luminous soft sky-wash echoing hero) */}
      <section
        id="download"
        aria-labelledby="download-heading"
        className="border-t border-[#E5E8EF]"
        style={{
          background:
            "linear-gradient(180deg, #FFFFFF 0%, #F4F9FF 65%, #EAF4FF 100%)",
        }}
      >
        <div className="mx-auto max-w-[1200px] px-4 py-24 sm:px-6 lg:px-8 lg:py-32">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <h2
                id="download-heading"
                className="font-display text-balance text-4xl font-semibold tracking-[-0.025em] text-[#111318] sm:text-5xl"
              >
                Download Tsukuyomi OS {RELEASE.version}
              </h2>
              <p className="mt-4 max-w-[58ch] text-pretty text-base leading-relaxed text-[#4B5260]">
                The full{" "}
                <span className="font-mono font-medium text-[#111318] tabular-nums">
                  {RELEASE.isoSize}
                </span>{" "}
                offline ISO is hosted on SourceForge for direct single-file
                downloads. Source code, checksums, and full package manifests
                live on GitHub Releases.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <a
                  href={RELEASE.urls.sourceforgeIso}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-12 items-center gap-2.5 rounded-full bg-[#111318] px-7 text-sm font-semibold text-white shadow-[0_14px_30px_-12px_rgba(17,19,24,0.45)] transition-colors duration-150 hover:bg-[#242834]"
                >
                  <Download className="h-4 w-4 text-white" aria-hidden="true" />
                  <span>Download Offline ISO ({RELEASE.isoSize})</span>
                </a>

                <a
                  href={RELEASE.urls.githubOsRelease}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-12 items-center gap-2 rounded-full border border-[#CFD6E3] bg-white px-6 text-sm font-medium text-[#111318] transition-colors duration-150 hover:bg-[#F6F8FC]"
                >
                  <GitBranch className="h-4 w-4 text-[#505662]" aria-hidden="true" />
                  <span>GitHub Release {RELEASE.version}</span>
                  <ArrowUpRight className="h-3.5 w-3.5 text-[#616978]" aria-hidden="true" />
                </a>

                <a
                  href={RELEASE.urls.sourceforgeFolder}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-12 items-center gap-1.5 px-3 text-sm font-medium text-[#4B5260] underline decoration-[#B8C2D4] transition-colors duration-150 hover:text-[#111318]"
                >
                  <span>SourceForge Files</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>

            {/* SHA-256 Checksum Ledger */}
            <div className="border-t border-[#D8E2F0] pt-6 lg:col-span-5 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-8">
              <div className="flex items-center justify-between gap-3">
                <span className="inline-flex items-center gap-2 text-xs font-semibold text-[#111318]">
                  <ShieldCheck
                    className="h-4 w-4 text-[#111318]"
                    aria-hidden="true"
                  />
                  <span>SHA-256 Verification</span>
                </span>
                <button
                  type="button"
                  onClick={handleCopySha}
                  className="inline-flex items-center gap-1.5 rounded-full border border-[#CFD6E3] bg-white px-3 py-1 font-mono text-xs font-medium text-[#111318] transition-colors duration-150 hover:bg-[#F3F6FB]"
                >
                  {copied ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-[#1D80F5]" aria-hidden="true" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Copy SHA-256</span>
                    </>
                  )}
                </button>
              </div>

              <code
                translate="no"
                className="mt-3 block overflow-x-auto whitespace-nowrap rounded-lg border border-[#D8E2F0] bg-white px-3 py-2 font-mono text-[11px] text-[#111318] tabular-nums"
              >
                {RELEASE.sha256}
              </code>

              <p className="mt-2.5 font-mono text-[11px] text-[#505662]">
                <span translate="no">{RELEASE.isoFilename}</span> ·{" "}
                <span className="tabular-nums">{RELEASE.isoBytes}</span>
              </p>

              <span className="sr-only" aria-live="polite">
                {copied ? "SHA-256 checksum copied to clipboard." : ""}
              </span>
            </div>
          </div>

          {/* 4-Step Sequential Install Strip (Hairline-divided, zero cards) */}
          <ol className="mt-16 grid grid-cols-1 divide-y divide-[#D8E2F0] border-y border-[#D8E2F0] sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-4 lg:divide-x">
            {INSTALL_STEPS.map((item) => (
              <li
                key={item.step}
                className="py-5 sm:odd:pr-6 sm:even:pl-6 lg:px-6 lg:first:pl-0 lg:last:pr-0"
              >
                <div className="flex items-baseline gap-2.5">
                  <span className="font-mono text-xs font-semibold text-[#1D80F5] tabular-nums">
                    {item.step}.
                  </span>
                  <span className="text-sm font-semibold text-[#111318]">
                    {item.title}
                  </span>
                </div>
                <p className="mt-1.5 text-xs leading-relaxed text-[#505662]">
                  {item.detail}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Clean Light Hairline Footer + Giant Tsukuyomi Wordmark */}
      <footer className="overflow-hidden border-t border-[#E5E8EF] bg-white">
        <div className="mx-auto flex max-w-[1200px] flex-col justify-between gap-6 px-4 pt-12 pb-8 text-xs text-[#505662] sm:flex-row sm:items-center sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <Image
              src="/images/tsukuyomi-emblem.png"
              alt="Tsukuyomi OS Emblem"
              width={24}
              height={24}
              className="rounded-full"
            />
            <div>
              <p translate="no" className="font-semibold text-[#111318]">
                月読 · Tsukuyomi OS
              </p>
              <p className="mt-0.5 text-[#616978]">
                GPL-3.0-only · Built on CachyOS, Arch Linux, Hyprland &amp; Ryoku
              </p>
            </div>
          </div>

          <nav
            aria-label="Project repositories"
            className="flex flex-wrap items-center gap-5 font-medium text-[#4B5260]"
          >
            <a
              href={RELEASE.urls.githubOs}
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors duration-150 hover:text-[#111318]"
            >
              tsukuyomi
            </a>
            <a
              href={RELEASE.urls.githubShell}
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors duration-150 hover:text-[#111318]"
            >
              tsukuyomi-shell
            </a>
            <a
              href={RELEASE.urls.githubWeb}
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors duration-150 hover:text-[#111318]"
            >
              tsukuyomi-web
            </a>
            <a
              href={RELEASE.urls.sourceforgeFolder}
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors duration-150 hover:text-[#111318]"
            >
              SourceForge
            </a>
            <a
              href={RELEASE.urls.githubIssues}
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors duration-150 hover:text-[#111318]"
            >
              Issues
            </a>
          </nav>
        </div>

        {/* Monumental Edge-to-Edge Footer Wordmark */}
        <div
          aria-hidden="true"
          translate="no"
          className="mx-auto max-w-[1440px] select-none px-4 pt-4 pb-8 text-center sm:px-6 lg:pt-6 lg:pb-10"
        >
          <span
            className="font-display block font-semibold leading-[1.08] tracking-[-0.04em] text-[#111318]/[0.09]"
            style={{ fontSize: "clamp(4.25rem, 18.5vw, 16.5rem)" }}
          >
            Tsukuyomi
          </span>
        </div>
      </footer>
    </>
  );
}
