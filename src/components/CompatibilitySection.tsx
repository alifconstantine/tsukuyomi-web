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
      className="border-t border-[#E5E8EF] bg-[#F6F7FA]"
    >
      <div className="mx-auto max-w-[1200px] px-4 py-24 sm:px-6 lg:px-8 lg:py-32">
        <div className="max-w-3xl">
          <h2
            id="compat-heading"
            className="font-display text-balance text-3xl font-semibold tracking-[-0.025em] text-[#111318] sm:text-4xl"
          >
            Offline Windows and Android Runtimes
          </h2>
          <p className="mt-4 max-w-[64ch] text-pretty text-base leading-relaxed text-[#4B5260]">
            Open any{" "}
            <code translate="no" className="font-mono text-[#111318]">
              .exe
            </code>
            ,{" "}
            <code translate="no" className="font-mono text-[#111318]">
              .msi
            </code>
            ,{" "}
            <code translate="no" className="font-mono text-[#111318]">
              .apk
            </code>
            , or{" "}
            <code translate="no" className="font-mono text-[#111318]">
              .xapk
            </code>{" "}
            directly from Dolphin or the Dynamic Notch Shelf. Both{" "}
            <strong className="font-semibold text-[#111318]">WinBridge</strong>{" "}
            and{" "}
            <strong className="font-semibold text-[#111318]">DroidBridge</strong>{" "}
            ship inside the offline ISO with{" "}
            <span className="font-mono text-[#111318] tabular-nums">38</span>{" "}
            automated unit tests.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
          {/* Left: Light-Mode Main Launcher Simulator (Super+Space) */}
          <div className="rounded-2xl border border-[#DFE3EC] bg-white p-4 shadow-[0_14px_38px_-18px_rgba(15,23,42,0.12)] sm:p-5 lg:col-span-5">
            <div className="flex items-center gap-2.5 border-b border-[#E8EBF2] pb-3.5">
              <Search
                className="h-4 w-4 shrink-0 text-[#616978]"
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
                className="w-full bg-transparent text-sm text-[#111318] placeholder:text-[#7A8291] focus-visible:outline-none"
              />
              <kbd
                translate="no"
                className="hidden shrink-0 rounded border border-[#DFE3EC] bg-[#F6F7FA] px-1.5 py-0.5 font-mono text-[10px] text-[#505662] sm:inline"
              >
                Super+Space
              </kbd>
            </div>

            {/* Filter Pills */}
            <div
              role="group"
              aria-label="Filter launcher by runtime"
              className="mt-3 flex flex-wrap items-center gap-1.5"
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
                      ? "bg-[#111318] font-medium text-white"
                      : "border border-[#DFE3EC] bg-[#F8F9FB] text-[#4B5260] hover:bg-[#EFF2F7] hover:text-[#111318]"
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            {/* Launcher Entries List */}
            <div className="mt-3 divide-y divide-[#EFF1F6]">
              {filtered.length === 0 ? (
                <p className="py-8 text-center text-xs text-[#616978]">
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
                          ? "rounded-xl bg-[#EEF4FF] text-[#111318]"
                          : "text-[#4B5260] hover:bg-[#F6F7FA] hover:text-[#111318]"
                      }`}
                    >
                      <span className="flex min-w-0 items-center gap-3">
                        {entry.kind === "win" ? (
                          <Monitor
                            className="h-4 w-4 shrink-0 text-[#1D80F5]"
                            aria-hidden="true"
                          />
                        ) : (
                          <Smartphone
                            className="h-4 w-4 shrink-0 text-[#C92A2A]"
                            aria-hidden="true"
                          />
                        )}
                        <span className="min-w-0">
                          <span className="block truncate text-sm font-semibold text-[#111318]">
                            {entry.name}
                          </span>
                          <span className="block truncate text-xs text-[#505662]">
                            {entry.subtitle}
                          </span>
                        </span>
                      </span>

                      <span
                        translate="no"
                        className={`shrink-0 rounded px-2 py-0.5 font-mono text-[10px] font-semibold tracking-wider uppercase ${
                          entry.kind === "win"
                            ? "border border-[#1D80F5]/30 bg-[#1D80F5]/10 text-[#155CC2]"
                            : "border border-[#C92A2A]/30 bg-[#C92A2A]/10 text-[#A81E1E]"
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
            <div className="flex flex-wrap items-baseline justify-between gap-3 border-b border-[#D8DDE8] pb-4">
              <div>
                <h3 className="text-2xl font-bold tracking-[-0.02em] text-[#111318]">
                  {activeEntry.name}
                </h3>
                <p className="mt-1 text-sm text-[#505662]">
                  {activeEntry.kind === "win"
                    ? "WinBridge · Wine Staging + DXVK/VKD3D + Bubblewrap"
                    : "DroidBridge · Waydroid LineageOS 20 + Gamescope"}
                </p>
              </div>
              <span
                translate="no"
                className="font-mono text-xs text-[#505662]"
              >
                {activeEntry.format}
              </span>
            </div>

            <dl className="divide-y divide-[#E2E6EE] border-b border-[#E2E6EE]">
              <div className="grid grid-cols-1 gap-2 py-4 sm:grid-cols-12">
                <dt className="flex items-center gap-2 text-xs font-medium text-[#505662] sm:col-span-4">
                  <Shield className="h-3.5 w-3.5 text-[#C92A2A]" aria-hidden="true" />
                  <span>Isolation &amp; Lifecycle</span>
                </dt>
                <dd className="text-sm text-[#111318] sm:col-span-8">
                  {activeEntry.isolation}
                </dd>
              </div>

              <div className="grid grid-cols-1 gap-2 py-4 sm:grid-cols-12">
                <dt className="text-xs font-medium text-[#505662] sm:col-span-4">
                  Graphics &amp; Windowing
                </dt>
                <dd className="text-sm text-[#111318] sm:col-span-8">
                  {activeEntry.graphics}
                </dd>
              </div>

              <div className="grid grid-cols-1 gap-2 py-4 sm:grid-cols-12">
                <dt className="flex items-center gap-2 text-xs font-medium text-[#505662] sm:col-span-4">
                  <Terminal className="h-3.5 w-3.5 text-[#505662]" aria-hidden="true" />
                  <span>CLI Equivalent</span>
                </dt>
                <dd className="sm:col-span-8">
                  <code
                    translate="no"
                    className="block overflow-x-auto rounded-lg border border-[#DFE3EC] bg-white px-3 py-2 font-mono text-xs text-[#111318]"
                  >
                    $ {activeEntry.launchCmd}
                  </code>
                </dd>
              </div>

              <div className="grid grid-cols-1 gap-2 py-4 sm:grid-cols-12">
                <dt className="text-xs font-medium text-[#505662] sm:col-span-4">
                  Desktop Integration
                </dt>
                <dd className="text-sm leading-relaxed text-[#4B5260] sm:col-span-8">
                  {activeEntry.notes}
                </dd>
              </div>
            </dl>

            <p className="mt-5 text-xs leading-relaxed text-[#505662]">
              Optional Store Compat Add-ons (
              <span translate="no" className="font-mono text-[#111318]">
                winboat
              </span>
              ,{" "}
              <span translate="no" className="font-mono text-[#111318]">
                faugus-launcher
              </span>
              ,{" "}
              <span translate="no" className="font-mono text-[#111318]">
                proton-cachyos-native
              </span>
              ) install anytime from Tsukuyomi Store without modifying base
              system packages.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
