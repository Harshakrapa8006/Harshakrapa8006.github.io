# krapaharsha.me

Personal portfolio and interactive digital desk for **Krapa Harsha Vardhan** — built with React 19, TypeScript, Vite, and Three.js.

## Features

- **3D Studio Desk (`Desk`)**: Three.js workspace featuring a live `CSS3DRenderer` `HK/OS 2.6` monitor with hover-to-focus camera transitions, physical CRT power switch, and a field notebook.
- **HK/OS Workstation**: Draggable desktop window with story chapters (`About`, `Experience`, `Selected Work`, `Contact`), downloadable CV PDF, `pwsh.exe`, and CRT standby / BIOS POST reboot sequence.
- **Field Notebook**: Single-ruled blue-ink notes and technical SVG schematics.
- **Editorial Reader & Mobile View**: Responsive full-screen continuous reader and automatic non-WebGL fallback.

## Commands

```bash
pnpm install
pnpm dev                  # local dev server
pnpm build                # type-check + build into dist/
node scripts/generate-cv.mjs  # regenerate public/Krapa_Harsha_Vardhan_CV.pdf
```

## Deployment

Push to `main` to deploy automatically to **`krapaharsha.me`** via [`.github/workflows/deploy.yml`](./.github/workflows/deploy.yml).
