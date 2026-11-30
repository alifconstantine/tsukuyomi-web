# 月読 · Tsukuyomi OS Web

Official landing page for **Tsukuyomi OS** built with **Next.js 16 (App Router)**, **React 19**, **TypeScript**, and **Tailwind CSS v4** — designed in a bright sky-to-white editorial aesthetic showcasing 2K upscaled desktop captures, alternating feature walkthroughs, interactive **WinBridge / DroidBridge** launcher inspection, real UEFI boot & **Bubble Tea v2 TUI** frames, system requirements, and direct **SourceForge** offline ISO downloads.

![Tsukuyomi OS Landing Page Hero](docs/screenshots/web-hero.webp)

---

## Showcase

![Tsukuyomi OS Alternating Feature Showcase](docs/screenshots/web-features.webp)

| Dynamic Notch & QS Bar | Tsukuyomi Store & Subshells |
| :---: | :---: |
| ![Dynamic Notch](public/images/shot-desktop-notch-2k.webp) | ![Tsukuyomi Store](public/images/shot-store-subshells-2k.webp) |
| **19 Live Bar Styles** | **Tsukuyomi Wallpapers (`ryogami`)** |
| ![Bar Styles](public/images/shot-store-bars-2k.webp) | ![Wallpapers](public/images/shot-wallpapers-2k.webp) |
| **CachyOS Kernel & Kitty Fetch** | **Bubble Tea v2 TUI & SDDM Orbital** |
| ![Kitty Fastfetch](public/images/shot-fastfetch-2k.webp) | ![SDDM Orbital](public/images/boot-sddm.webp) |

---

## Highlights

- **Luminous Sky-to-White Editorial Hero:** Adaptive transparent-to-frosted top bar, serif display typography (`Source Serif 4` + `Hanken Grotesk` + `JetBrains Mono`), direct SourceForge `v1.0.0` download pill, and a single frameless 2K desktop showcase.
- **Alternating Feature Walkthroughs (`#features`):** Five smooth scroll-reveal (`IntersectionObserver`, `prefers-reduced-motion` aware) sections highlighting real 2K-upscaled captures (`waifu2x-ncnn-vulkan`) of the desktop, Dynamic Notch, Tsukuyomi Store, 19 Bar Styles, `ryogami` Wallpapers, and `tsukuyomi-fetch`.
- **Interactive Compatibility Launcher (`#compat`):** Live search + `/win` (WinBridge) & `/apk` (DroidBridge) filters paired with a hairline-ruled Runtime Inspector.
- **Real UEFI Boot & Installer Pipeline (`#boot`):** Five native 16:9 captures extracted directly from a real UEFI installation (`Limine UKI`, `Plymouth`, `TUI Plan`, `Offline Install`, `SDDM Clockwork Orbital`).
- **System Requirements & Download (`#specs`, `#download`):** Semantic HTML specification table, direct 5.7 GiB SourceForge offline ISO download, one-click SHA-256 copy, 4-step install guide, and monumental `Tsukuyomi` footer wordmark.

---

## Project Links

- **OS ISO Builder, Boot Stack & Releases:** [alifconstantine/tsukuyomi](https://github.com/alifconstantine/tsukuyomi) ([Release v1.0.0](https://github.com/alifconstantine/tsukuyomi/releases/tag/v1.0.0))
- **Desktop Shell & Patches:** [alifconstantine/tsukuyomi-shell](https://github.com/alifconstantine/tsukuyomi-shell) ([Release v1.0.0](https://github.com/alifconstantine/tsukuyomi-shell/releases/tag/v1.0.0))
- **Offline ISO Downloads (~5.7 GiB):** [SourceForge (`tsukuyomi-os`)](https://sourceforge.net/projects/tsukuyomi-os/files/v1.0.0/)

---

## Local Development

### Prerequisites

- Node.js `>= 20` and `npm`

### Run Locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Lint & Production Build

```bash
npm run lint
npm run build
npm run start
```

---

## Deploy to Vercel

This project builds cleanly as a static Next.js App Router site (`○ Static`) with zero environment variables required:

1. Import **`alifconstantine/tsukuyomi-web`** in the [Vercel Dashboard](https://vercel.com/new).
2. Keep the default **Next.js** framework preset (`npm run build`).
3. Click **Deploy**.

Or deploy from the CLI:

```bash
npx vercel --prod
```

## License

Licensed under **GNU General Public License v3.0**.
