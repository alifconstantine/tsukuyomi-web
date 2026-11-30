export const RELEASE = {
  version: "v1.0.0",
  dateTag: "2026.11",
  isoFilename: "tsukuyomi-os-v1.0.0-x86_64.iso",
  isoSize: "5.7\u00A0GiB",
  isoBytes: "6,031,548,416 bytes",
  sha256: "6e7ffdd9b534f33eab2fe00bd709d561b2009b675fd4b8a3ad97f53f3e05ff61",
  kernelVersion: "Linux 7.3.5-2-cachyos",
  hyprlandVersion: "Hyprland 0.57.2 (Wayland)",
  fishVersion: "fish 4.9.3",
  kittyVersion: "kitty 0.51.1",
  desktopPkg: "tsukuyomi-ryoku-desktop 1.0.9.r6109.g08ff328-42",
  ryokuPin: "08ff328",
  livePackagesCount: 299,
  compatTestsCount: 38,
  urls: {
    sourceforgeIso:
      "https://sourceforge.net/projects/tsukuyomi-os/files/v1.0.0/tsukuyomi-os-v1.0.0-x86_64.iso/download",
    sourceforgeFolder:
      "https://sourceforge.net/projects/tsukuyomi-os/files/v1.0.0/",
    sourceforgeLatest:
      "https://sourceforge.net/projects/tsukuyomi-os/files/latest/download",
    githubOs: "https://github.com/alifconstantine/tsukuyomi",
    githubOsRelease:
      "https://github.com/alifconstantine/tsukuyomi/releases/tag/v1.0.0",
    githubShell: "https://github.com/alifconstantine/tsukuyomi-shell",
    githubShellRelease:
      "https://github.com/alifconstantine/tsukuyomi-shell/releases/tag/v1.0.0",
    githubWeb: "https://github.com/alifconstantine/tsukuyomi-web",
    githubIssues: "https://github.com/alifconstantine/tsukuyomi/issues",
  },
} as const;

export interface DemoShot {
  id: string;
  shortLabel: string;
  title: string;
  windowTitle: string;
  src: string;
  alt: string;
  caption: string;
  specs: { label: string; value: string }[];
}

export const DEMO_SHOTS: DemoShot[] = [
  {
    id: "desktop",
    shortLabel: "Desktop",
    title: "Dynamic Notch & QS Bar Islands",
    windowTitle: "Hyprland 0.57.2 · QS Bar Islands · Dynamic Notch",
    src: "/images/shot-desktop-notch.jpg",
    alt: "Tsukuyomi OS Hyprland desktop over Cloud Valley wallpaper with open Dynamic Notch Home controls and bottom capsule dock",
    caption:
      "Three-pill Frosted top bar with a centered Dynamic Notch that expands into 13 modular utilities without cluttering the workspace.",
    specs: [
      { label: "Top Bar", value: "QS Bar Islands (3-pill)" },
      { label: "Dynamic Notch", value: "13 lazy-loaded tabs" },
      { label: "Default Wallpaper", value: "cloud-valley.webp" },
      { label: "Dock", value: "Capsule · Auto-hide & Stage Editor" },
    ],
  },
  {
    id: "subshells",
    shortLabel: "Store",
    title: "Tsukuyomi Store — Subshells & Add-ons",
    windowTitle: "Tsukuyomi Store · Subshells · Compat Add-ons",
    src: "/images/shot-store-subshells.jpg",
    alt: "Tsukuyomi Store displaying Subshells catalog including Caelestia, Gokko, Imi, Python, and Tansu with Compat Add-ons in the sidebar",
    caption:
      "One unified Store for Subshells, Themes, Lockscreens, Flatpak/Flathub Apps, Bundles, and Windows/Android Compat Add-ons.",
    specs: [
      { label: "Subshells", value: "Caelestia, Gokko, Imi, Python, Tansu" },
      { label: "Compat Add-ons", value: "winboat, faugus-launcher, proton-cachyos" },
      { label: "App Scope", value: "Flatpak + Flathub pre-registered" },
      { label: "Keyboard Nav", value: "Arrows Browse · Enter Open · Esc Back" },
    ],
  },
  {
    id: "bars",
    shortLabel: "Bar Styles",
    title: "19 Curated Bar Compositions",
    windowTitle: "Tsukuyomi Store · Bar Styles (19 results)",
    src: "/images/shot-store-bars.jpg",
    alt: "Tsukuyomi Store Bar Styles view showing 19 bar compositions including Dynamic Island, Chroma, Kairos, Karuma, Nacre, Orbit, Orpheus, and QS Bar",
    caption:
      "Switch bar styles live between QS Bar, Dynamic Island, Kairos, Orpheus, Orbit, Nacre, and more while keeping shared shell tokens intact.",
    specs: [
      { label: "Catalog Size", value: "19 bar compositions" },
      { label: "Active Default", value: "QS Bar Islands" },
      { label: "Live Switch", value: "Zero relogin required" },
      { label: "Config Source", value: "~/.config/ryoku/shell.json" },
    ],
  },
  {
    id: "wallpapers",
    shortLabel: "Wallpapers",
    title: "Tsukuyomi Wallpapers (ryogami)",
    windowTitle: "ryogami · Super+W · 26 Bundled Wallpapers",
    src: "/images/shot-wallpapers.jpg",
    alt: "Tsukuyomi Wallpapers ryogami carousel over Cloud Valley with slanted cards, colour filter bar, and 26 bundled wallpapers",
    caption:
      "Press Super+W to browse 26 bundled wallpapers by colour, preview live transitions with Space, and apply instantly with Enter.",
    specs: [
      { label: "Shortcut", value: "Super + W" },
      { label: "Bundled Collection", value: "26 wallpapers offline" },
      { label: "Filter Bar", value: "Stills · Video · Scenes · By colour" },
      { label: "VM Safe Mode", value: "Crossfade fallback on llvmpipe" },
    ],
  },
  {
    id: "terminal",
    shortLabel: "Terminal",
    title: "Kitty + Fish + tsukuyomi-fetch",
    windowTitle: "kitty 0.51.1 · fish 4.9.3 · tsukuyomi-fetch",
    src: "/images/shot-fastfetch.jpg",
    alt: "Kitty terminal running tsukuyomi-fetch showing the red moon torii emblem, Linux 7.3.5-2-cachyos kernel, Hyprland 0.57.2, fish 4.9.3, and Btrfs disk usage",
    caption:
      "Kitty renders the high-resolution vector moon emblem natively via the Kitty graphics protocol alongside Fish, Starship, and Btrfs telemetry.",
    specs: [
      { label: "Kernel", value: "Linux 7.3.5-2-cachyos" },
      { label: "Compositor", value: "Hyprland 0.57.2 (Wayland)" },
      { label: "Shell & Term", value: "fish 4.9.3 · kitty 0.51.1" },
      { label: "Filesystem", value: "Btrfs (@, @home, @swap) + Snapper" },
    ],
  },
];

export interface RequirementRow {
  component: string;
  minimum: string;
  recommended: string;
  notes: string;
}

export const SYSTEM_REQUIREMENTS: RequirementRow[] = [
  {
    component: "CPU Architecture",
    minimum: "x86-64 (64-bit), 2 cores",
    recommended: "x86-64-v3 (Haswell / Excavator+), 4+ cores",
    notes: "CachyOS v3 repositories optimize binaries for x86-64-v3 while keeping generic x86-64 compatibility.",
  },
  {
    component: "Firmware",
    minimum: "64-bit UEFI (required)",
    recommended: "64-bit UEFI, Secure Boot Disabled",
    notes: "Limine UKI and efibootmgr require UEFI. Legacy BIOS installations are blocked by pre-flight checks.",
  },
  {
    component: "Memory (RAM)",
    minimum: "4\u00A0GiB",
    recommended: "8\u00A0GiB – 16\u00A0GiB+",
    notes: "4\u00A0GiB runs the live installer and desktop; 8\u00A0GiB+ is recommended for WinBridge and Waydroid multitasking.",
  },
  {
    component: "Storage",
    minimum: "32\u00A0GiB free disk",
    recommended: "64\u00A0GiB+ SSD / NVMe",
    notes: "Guided partitioning creates a 2\u00A0GiB FAT32 ESP, Btrfs root (@, @home, @swap), and a 4\u00A0GiB swapfile.",
  },
  {
    component: "Graphics (GPU)",
    minimum: "OpenGL / Vulkan or VM (virtio-vga-gl / llvmpipe)",
    recommended: "AMD Radeon, Intel Graphics, or NVIDIA Turing+",
    notes: "NVIDIA ships linux-cachyos-nvidia-open (GTX 16xx / RTX 20xx+). Software renderers auto-enable the lightweight profile.",
  },
  {
    component: "Installation Media",
    minimum: "8\u00A0GB USB flash drive",
    recommended: "USB 3.0, 8\u00A0GB+",
    notes: "Full offline ISO is 5.7\u00A0GiB. Flash using Ventoy, dd, Rufus (DD mode), or BalenaEtcher.",
  },
  {
    component: "Network",
    minimum: "Not required (Offline ISO)",
    recommended: "Ethernet or Wi-Fi post-install",
    notes: "All 150 hardware, browser, and Flatpak combinations install offline. Internet is only needed for updates and Flathub.",
  },
];

export interface CompatEntry {
  id: string;
  name: string;
  kind: "win" | "apk";
  subtitle: string;
  format: string;
  isolation: string;
  graphics: string;
  launchCmd: string;
  notes: string;
}

export const COMPAT_ENTRIES: CompatEntry[] = [
  {
    id: "notepadpp",
    name: "Notepad++",
    kind: "win",
    subtitle: "Win32 Editor · Per-app Prefix",
    format: ".exe / NSIS Installer",
    isolation: "Bubblewrap (--cap-drop ALL, --unshare-uts, no D-Bus session bus)",
    graphics: "Wine Staging WoW64 · ClearType LCD contrast · Native Wayland DPI",
    launchCmd: "tsukuyomi-win run notepadpp --sandbox",
    notes: "Prefix locks during setup and normal runs. Local file:// URIs map automatically to read-only drive E:\\.",
  },
  {
    id: "sevenzip",
    name: "7-Zip File Manager",
    kind: "win",
    subtitle: "MSI Package · Sandboxed Prefix",
    format: ".msi Windows Installer",
    isolation: "Isolated ~/.local/share/tsukuyomi/windows/prefixes/7-zip",
    graphics: "Wine Staging · Light MSI installer controls for readable defaults",
    launchCmd: "tsukuyomi-win install 7z2409-x64.msi",
    notes: "Exports Start Menu .lnk entries to desktop launchers automatically and cleans failed prefixes on cancel.",
  },
  {
    id: "win-game",
    name: "DirectX 11 / 12 Title",
    kind: "win",
    subtitle: "DXVK + VKD3D-Proton · NTSync",
    format: ".exe / Portable or Setup",
    isolation: "Bubblewrap + GPU /sys & /dev/dri passthrough + persistent shader cache",
    graphics: "dxvk-mingw-git + vkd3d-proton-mingw-git · PRIME env forwarding",
    launchCmd: "tsukuyomi-win run game-prefix --dxvk --vkd3d",
    notes: "Supports Wine Staging inside Bubblewrap or UMU Proton via explicit opt-in, with Force Stop recovery in Hub.",
  },
  {
    id: "fdroid",
    name: "F-Droid",
    kind: "apk",
    subtitle: "Pre-seeded Offline FOSS App Store",
    format: ".apk (SHA-256 Verified in ISO)",
    isolation: "Waydroid LineageOS 20 container · OOMScoreAdjust=500",
    graphics: "Phone Standard viewport · Mesa / VirtIO / SwiftShader auto-detect",
    launchCmd: "tsukuyomi-droid launch org.fdroid.fdroid",
    notes: "Bundled offline in the ISO via compat-apks.sha256. Container sleeps after 10 minutes idle to reclaim RAM.",
  },
  {
    id: "aurora",
    name: "Aurora Store",
    kind: "apk",
    subtitle: "Pre-seeded Play Store Client",
    format: ".apk / Split .xapk & .apkm",
    isolation: "Targeted ADB (-s <waydroid_ip>:5555) · Downloads ACL UID 1023",
    graphics: "Resizable Phone preset (Compact / Standard / Wide via Super+Alt+R)",
    launchCmd: "tsukuyomi-droid install AuroraStore.apk",
    notes: "tsukuyomi-droid-watch.service exports newly installed Android apps and icons to the Main Launcher automatically.",
  },
  {
    id: "android-game",
    name: "Android 16:9 Game Mode",
    kind: "apk",
    subtitle: "Gamescope Micro-Compositor",
    format: ".apk / .xapk with OBB",
    isolation: "waydroid session start nested inside gamescope --expose-wayland",
    graphics: "16:9 Gamescope surface · Controller & mouse capture",
    launchCmd: "tsukuyomi-droid launch com.example.game --mode game",
    notes: "Per-app window mode (Phone, Landscape, or Game) is configurable in Hub -> Compatibility -> Android.",
  },
];
