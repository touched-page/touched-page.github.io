---
title: Desktop & Mobile App (touched)
description: Use touched.page and self-hosted touched-node as a dedicated app on Windows, macOS, Linux, Android, and iOS—with offline reading, local game scanning, share-to-add, local poster export, and in-app updates.
---

# Desktop & Mobile App (`touched`)

[`touched-page/touched-app`](https://github.com/touched-page/touched-app) (`AGPL-3.0-only` + `NOTICE`) is the official cross-platform **`touched`** app for **Windows, macOS, Linux, Android, and iOS**. It works with both **`https://touched.page`** and any self-hosted **[`touched-node`](/guide/self-hosting)**.

---

## 1. Download & Supported Platforms

Packages for all five platforms are built openly on GitHub:

- **Source & Releases**: **[`touched-page/touched-app` Releases](https://github.com/touched-page/touched-app/releases)**
- **Desktop**: Windows, macOS, and Linux
- **Mobile**: Android (signed APK) and iOS (unsigned `.ipa` for sideloading via [AltStore](https://altstore.io/), [SideStore](https://sidestore.io/), or [Sideloadly](https://sideloadly.io/), with an `altstore-source.json` feed for updates)

---

## 2. Desktop Experience (Windows, macOS, Linux)

- **Integrated frameless window**: Merges the top navigation bar into your desktop window cleanly, stays synced with dark and light themes, and opens external links in your default browser.
- **System browser sign-in**: Signing in with Google, GitHub, or Linux.DO uses your system browser so you can reuse existing sessions and passkeys, then returns automatically to `touched`.
- **System tray & shortcuts**: Keep `touched` running quietly in the system tray on close, open Search & Add from anywhere with `Alt+Shift+K`, and use `Ctrl/⌘+K` (search) or `Ctrl/⌘+,` (Settings) inside the app. Toggle tray and global shortcut behavior anytime under **Settings → Account**.
- **Local game library scanner & 1-click launch**: From `/works/search`, run a read-only scan of your installed **Steam**, **GOG**, and **Epic** (including Heroic and Legendary) games, see which titles are not yet in your library, and add them individually or in a batch. Installed games also show a **Play** button on your Library and Work pages to launch through their native store client.
- **Native notifications**: Get desktop notifications for new comments, replies, and followers while the app is open or running in the background (toggle anytime in Settings).

---

## 3. Mobile Experience & Quick `/share` (Android & iOS)

Most reading, watching, and gaming on phones happens inside native apps where desktop browser extensions do not exist:

1. **Android share-to-add**: Inside **Qidian**, **Douban**, **Bilibili**, **WeRead**, **Steam Mobile**, or any browser, tap **Share → touched**. The app cleans up extra promotional text, extracts the link, and opens `/share` so you can pick a tier, status, and save in seconds.
2. **Natural back navigation**: Use the Android back gesture to step through in-app pages smoothly.
3. **Works on iOS and mobile browsers too**: Anyone on iOS or a mobile browser can also open `/share` directly to paste a link and save quickly.

<img src="/screenshots/en/mobile-share-light.png" alt="Mobile /share quick capture screen (Light)" class="tp-only-light-block" style="max-width:340px;width:100%;border-radius:16px;border:1px solid var(--tp-doc-frame-bezel);margin:16px 0;" />
<img src="/screenshots/en/mobile-share-dark.png" alt="Mobile /share quick capture screen (Dark)" class="tp-only-dark-block" style="max-width:340px;width:100%;border-radius:16px;border:1px solid var(--tp-doc-frame-bezel);margin:16px 0;" />

---

## 4. Offline Reader, Local Posters, Updates & Node Switching

- **Offline read-only library & posts**: While signed in online, `touched` keeps a sanitized local copy of your library and posts so you can search, filter by 5-tier rating, and read your posts even when offline.
- **Complete local Poster PNG export**: When exporting ranking posters in Poster Studio (`/@handle/poster`), the app fetches cover images directly on your device and saves full PNG files through the system file picker—no server image proxy needed.
- **Deep links (`touched://`)**: Open works, profiles, search, `/share`, post writing, notifications, or Settings straight into the app.
- **Quiet in-app updates**: Check for updates manually anytime under **Settings → Account** with zero startup popups—Desktop verifies signatures and restarts in place, Android verifies the APK checksum and launches the system installer, and iOS lets you copy the AltStore / SideStore feed URL in one tap.
- **Self-hosted `touched-node` switching**: Defaults to `https://touched.page`. Switch to your own `https://` `touched-node` server from **Settings → Account** or the offline screen (with automatic health verification), and return to the official site anytime.

---

## 5. Build from Source & Feedback

```bash
git clone https://github.com/touched-page/touched-app.git
cd touched-app
cargo test --locked --manifest-path src-tauri/Cargo.toml -p touched-app-bridge
cargo install tauri-cli --version ^2 --locked
cargo tauri build
```

For Android or iOS builds, initialize the target once with `cargo tauri android init` or `cargo tauri ios init`, then run `cargo tauri android build --apk` or `cargo tauri ios build`.

Found a bug or have an idea? Report it in **[`touched-page/feedback`](https://github.com/touched-page/feedback/issues)** or open an issue directly on **[`touched-page/touched-app`](https://github.com/touched-page/touched-app/issues)**.
