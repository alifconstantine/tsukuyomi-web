"use client";

import { useMemo, useState } from "react";
import { Monitor, Search, Shield, Smartphone, Terminal } from "lucide-react";
import { COMPAT_ENTRIES } from "@/lib/release";

type FilterKind = "all" | "win" | "apk";

export function CompatibilitySection() {
  const [filter, setFilter] = useState<FilterKind>("all");
  const [query, setQuery] = useState("");
  const [selectedId, setSelectedId] = useState(COMPAT_ENTRIES[0].id);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return COMPAT_ENTRIES.filter((entry) => {
      if (filter !== "all" && entry.kind !== filter) return false;
      if (!q) return true;
      return (
        entry.name.toLowerCase().includes(q) ||
        entry.subtitle.toLowerCase().includes(q) ||
        entry.format.toLowerCase().includes(q)
      );
    });
  }, [filter, query]);

  const activeEntry =
    filtered.find((e) => e.id === selectedId) ??
    filtered[0] ??
    COMPAT_ENTRIES[0];

  return (
    <section
      id="compat"
      aria-labelledby="compat-heading"
      className="border-t border-[#EAE2D5]/10 bg-[#09090B]"
    >
      <div className="mx-auto max-w-[1440px] px-4 py-24 sm:px-6 lg:py-32">
        <div className="max-w-3xl">
          <h2
            id="compat-heading"
            className="text-balance text-3xl font-bold tracking-[-0.03em] text-[#EFEAE2] sm:text-4xl"
          >
            Offline Windows and Android Runtimes
          </h2>
          <p className="mt-4 max-w-[64ch] text-pretty text-base leading-relaxed text-[#B8B1A6]">
            Open any{" "}
            <code translate="no" className="font-mono text-[#EFEAE2]">
              .exe
            </code>
            ,{" "}
            <code translate="no" className="font-mono text-[#EFEAE2]">
              .msi
            </code>
            ,{" "}
            <code translate="no" className="font-mono text-[#EFEAE2]">
              .apk
            </code>
            , or{" "}
            <code translate="no" className="font-mono text-[#EFEAE2]">
              .xapk
            </code>{" "}
            directly from Dolphin or the Dynamic Notch Shelf. Both{" "}
            <strong className="font-semibold text-[#EFEAE2]">WinBridge</strong>{" "}
            and{" "}
            <strong className="font-semibold text-[#EFEAE2]">DroidBridge</strong>{" "}
            ship pre-bundled inside the offline ISO with{" "}
            <span className="font-mono text-[#EFEAE2] tabular-nums">38</span>{" "}
            automated unit tests.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
          {/* Left: Authentic Tsukuyomi Main Launcher (Super+Space with /win & /apk filters) */}
          <div className="rounded-2xl border border-[#EAE2D5]/14 bg-[#161616] p-4 sm:p-5 lg:col-span-5">
            <div className="flex items-center gap-2.5 border-b border-[#EAE2D5]/10 pb-3.5">
              <Search
                className="h-4 w-4 shrink-0 text-[#9E978B]"
                aria-hidden="true"
              />
              <label htmlFor="launcher-search" className="sr-only">
                Search Windows and Android compatibility entries
              </label>
              <input
                id="launcher-search"
                name="launcher-search"
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                autoComplete="off"
                spellCheck={false}
                placeholder="Search apps, /win, /apk…"
                className="w-full bg-transparent text-sm text-[#EFEAE2] placeholder:text-[#8C857A] focus-visible:outline-none"
              />
              <kbd
                translate="no"
                className="hidden shrink-0 rounded border border-[#EAE2D5]/15 px-1.5 py-0.5 font-mono text-[10px] text-[#9E978B] sm:inline"
              >
                Super+Space
              </kbd>
            </div>

            {/* Filter Pills (/all, /win, /apk) */}
            <div
              role="group"
              aria-label="Filter launcher by runtime"
              className="mt-3 flex items-center gap-1.5"
            >
              {(
                [
                  { id: "all", label: "All Runtimes" },
                  { id: "win", label: "/win · WinBridge" },
                  { id: "apk", label: "/apk · DroidBridge" },
                ] as const
              ).map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setFilter(tab.id)}
                  aria-pressed={filter === tab.id}
                  className={`rounded-full px-3 py-1 font-mono text-xs transition-colors duration-150 ${
                    filter === tab.id
                      ? "bg-[#EFEAE2] font-semibold text-[#111114]"
                      : "border border-[#EAE2D5]/12 text-[#B8B1A6] hover:bg-white/[0.06] hover:text-[#EFEAE2]"
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            {/* Launcher Entries List */}
            <div className="mt-3 divide-y divide-[#EAE2D5]/8">
              {filtered.length === 0 ? (
                <p className="py-8 text-center text-xs text-[#9E978B]">
                  No runtime entries match &ldquo;{query}&rdquo;. Clear the search
                  filter to inspect bundled runtimes.
                </p>
              ) : (
                filtered.map((entry) => {
                  const selected = entry.id === activeEntry.id;
                  return (
                    <button
                      key={entry.id}
                      type="button"
                      onClick={() => setSelectedId(entry.id)}
                      className={`flex w-full items-center justify-between gap-3 px-3 py-3 text-left transition-colors duration-150 ${
                        selected
                          ? "rounded-lg bg-white/[0.09] text-[#EFEAE2]"
                          : "text-[#B8B1A6] hover:bg-white/[0.04] hover:text-[#EFEAE2]"
                      }`}
                    >
                      <span className="flex min-w-0 items-center gap-3">
                        {entry.kind === "win" ? (
                          <Monitor
                            className="h-4 w-4 shrink-0 text-[#EFEAE2]"
                            aria-hidden="true"
                          />
                        ) : (
                          <Smartphone
                            className="h-4 w-4 shrink-0 text-[#EFEAE2]"
                            aria-hidden="true"
                          />
                        )}
                        <span className="min-w-0">
                          <span className="block truncate text-sm font-medium text-[#EFEAE2]">
                            {entry.name}
                          </span>
                          <span className="block truncate text-xs text-[#9E978B]">
                            {entry.subtitle}
                          </span>
                        </span>
                      </span>

                      <span
                        translate="no"
                        className={`shrink-0 rounded px-2 py-0.5 font-mono text-[10px] font-semibold tracking-wider uppercase ${
                          entry.kind === "win"
                            ? "border border-[#EAE2D5]/22 text-[#EFEAE2]"
                            : "border border-[#C92A2A]/55 bg-[#C92A2A]/16 text-[#F5C2C2]"
                        }`}
                      >
                        {entry.kind}
                      </span>
                    </button>
                  );
                })
              )}
            </div>
          </div>

          {/* Right: Hairline-Ruled Runtime Specification Inspector (Zero Cards) */}
          <div className="lg:col-span-7 lg:pl-4">
            <div className="flex flex-wrap items-baseline justify-between gap-3 border-b border-[#EAE2D5]/14 pb-4">
              <div>
                <h3 className="text-2xl font-bold tracking-[-0.02em] text-[#EFEAE2]">
                  {activeEntry.name}
                </h3>
                <p className="mt-1 text-sm text-[#9E978B]">
                  {activeEntry.kind === "win"
                    ? "WinBridge · Wine Staging + DXVK/VKD3D + Bubblewrap"
                    : "DroidBridge · Waydroid LineageOS 20 + Gamescope"}
                </p>
              </div>
              <span
                translate="no"
                className="font-mono text-xs text-[#B8B1A6]"
              >
                {activeEntry.format}
              </span>
            </div>

            <dl className="divide-y divide-[#EAE2D5]/11 border-b border-[#EAE2D5]/11">
              <div className="grid grid-cols-1 gap-2 py-4 sm:grid-cols-12">
                <dt className="flex items-center gap-2 text-xs font-medium text-[#9E978B] sm:col-span-4">
                  <Shield className="h-3.5 w-3.5 text-[#C92A2A]" aria-hidden="true" />
                  <span>Isolation &amp; Lifecycle</span>
                </dt>
                <dd className="text-sm text-[#EFEAE2] sm:col-span-8">
                  {activeEntry.isolation}
                </dd>
              </div>

              <div className="grid grid-cols-1 gap-2 py-4 sm:grid-cols-12">
                <dt className="text-xs font-medium text-[#9E978B] sm:col-span-4">
                  Graphics &amp; Windowing
                </dt>
                <dd className="text-sm text-[#EFEAE2] sm:col-span-8">
                  {activeEntry.graphics}
                </dd>
              </div>

              <div className="grid grid-cols-1 gap-2 py-4 sm:grid-cols-12">
                <dt className="flex items-center gap-2 text-xs font-medium text-[#9E978B] sm:col-span-4">
                  <Terminal className="h-3.5 w-3.5 text-[#9E978B]" aria-hidden="true" />
                  <span>CLI Equivalent</span>
                </dt>
                <dd className="sm:col-span-8">
                  <code
                    translate="no"
                    className="block overflow-x-auto rounded-lg border border-[#EAE2D5]/12 bg-[#121215] px-3 py-2 font-mono text-xs text-[#EFEAE2]"
                  >
                    $ {activeEntry.launchCmd}
                  </code>
                </dd>
              </div>

              <div className="grid grid-cols-1 gap-2 py-4 sm:grid-cols-12">
                <dt className="text-xs font-medium text-[#9E978B] sm:col-span-4">
                  Desktop Integration
                </dt>
                <dd className="text-sm leading-relaxed text-[#B8B1A6] sm:col-span-8">
                  {activeEntry.notes}
                </dd>
              </div>
            </dl>

            <p className="mt-5 text-xs leading-relaxed text-[#9E978B]">
              Optional Store Compat Add-ons (
              <span translate="no" className="font-mono text-[#B8B1A6]">
                winboat
              </span>
              ,{" "}
              <span translate="no" className="font-mono text-[#B8B1A6]">
                faugus-launcher
              </span>
              ,{" "}
              <span translate="no" className="font-mono text-[#B8B1A6]">
                proton-cachyos-native
              </span>
              ) can be installed anytime from Tsukuyomi Store without modifying
              base system packages.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
