# MRPACK Diff Viewer

**[mrpack-diff.karilaa.dev](https://mrpack-diff.karilaa.dev/)**

A local-first developer workbench for inspecting Modrinth `.mrpack` archives and comparing pack editions side by side. Parsing and comparison happen entirely in the browser, so archives never leave your device.

![Valley layout comparing two pack editions](assets/screenshot.png)

## How to use it

1. Drop one or more `.mrpack` or `.zip` archives onto the workbench, or select them with **Add packs**.
2. Inspect a pack through its **Overview**, **Mods**, **Additional files**, and **Raw index** views.
3. Adding a second pack opens **Compare** automatically. Select a pack to inspect it individually, then use **Compare** to return to the diff.
4. Filter the comparison by text or change type, then select a mod version or file size for hashes, environment flags, paths, and download URLs.

Choose **Load demo** on the empty screen to explore the complete workflow without providing an archive.

## Features

- Open, drop, and manage multiple `.mrpack` or `.zip` files.
- Reads `modrinth.index.json` from each pack.
- Browse metadata, mods, override files, hashes, download URLs, and environment flags.
- Search compact tables and open complete records in accessible detail sheets.
- Compare every loaded edition side by side with missing, version, and detail filters.
- Matches mods by Modrinth project id when available, with normalized file/path fallback.
- Missing mods are shown first, then same-mod version/detail differences.
- Choose System, Light, or Dark mode in the Valley interface.
- Navigate the responsive desktop workbench and mobile drawer with keyboard-accessible controls.
- Remove individual packs with Undo or clear the workbench with confirmation.

## Interface

Select the folder icon in **Mods** or a version in **Compare** to open the detail sheet. For a recognized Modrinth project, the sheet adds its full name, icon, short description and project link. Archive details remain available offline.

On small screens, open the pack list with the sidebar button. Comparison rows stack into cards showing each edition’s value.

The viewer is read-only. It does not modify the source archive or generate a replacement pack.

## Stack

- Vite, React, and TypeScript
- Tailwind CSS v4
- shadcn Nova components on Base UI
- Vitest, Testing Library, Playwright, and axe-core

## Local development

The project is tested with Node.js 24. Install dependencies and start Vite:

```bash
npm ci
npm run dev
```

Vite prints the local URL. To inspect a production build locally:

```bash
npm run build
npm run preview
```

The Cloudflare Vite plugin serves the frontend and the project lookup endpoint together at the site root.

## Quality checks

```bash
npm run format:check
npm run typecheck
npm run lint
npm test
npx playwright install --with-deps chromium
npm run test:e2e
npm run build
```

## Deployment

Cloudflare Workers Builds watches `main` and runs `npm run build` followed by `npm run deploy`. The Cloudflare CLI publishes the prebuilt Worker and assets from `.cloudflare/output`. GitHub Actions independently verifies pushes and pull requests.

## Privacy

Packs are read and compared in your browser. Opening a mod with a recognized project ID requests `/api/project/<id>` from the Worker. The Worker sends the project ID to Modrinth and returns public project details. Your browser loads the icon from Modrinth’s CDN. Archive contents, hashes and file paths stay on your device. Download links open only when you select them.

## Artwork

The backdrop uses [Seamless HD Landscape in Parts](https://opengameart.org/content/seamless-hd-landscape-in-parts) by PWL ([CC0](https://creativecommons.org/publicdomain/zero/1.0/)), tinted for the light and dark themes. The grass block, chest and landing controls are original SVG pixel art.
