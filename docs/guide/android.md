# Android App (`touched`) & Mobile `/share`

[`touched-page/touched-android`](https://github.com/touched-page/touched-android) (`AGPL-3.0-only` + `NOTICE`) is a lightweight Android app (installed on your home screen as **`touched`**) that works with both **`https://touched.page`** and any self-hosted **`touched-node`**.

It pairs the mobile web interface and quick **`/share`** page with two native Android features: **direct share-to-save from other apps** and **on-device page metadata extraction** when a site needs your phone's own connection.

<img src="/screenshots/en/mobile-share-light.png" alt="Mobile /share quick capture screen (Light)" class="tp-only-light-block" style="max-width:340px;width:100%;border-radius:16px;border:1px solid var(--tp-doc-frame-bezel);margin:16px 0;" />
<img src="/screenshots/en/mobile-share-dark.png" alt="Mobile /share quick capture screen (Dark)" class="tp-only-dark-block" style="max-width:340px;width:100%;border-radius:16px;border:1px solid var(--tp-doc-frame-bezel);margin:16px 0;" />

---

## 1. Download APK

Download the signed official APK directly from GitHub Releases:

- **Direct APK (`v0.1.0`)**: **[touched-android-v0.1.0.apk](https://github.com/touched-page/touched-android/releases/download/v0.1.0/touched-android-v0.1.0.apk)**
- **Release Notes & SHA-256**: **[v0.1.0 on GitHub](https://github.com/touched-page/touched-android/releases/tag/v0.1.0)** (or [Latest Release](https://github.com/touched-page/touched-android/releases/latest))
- **Requirements**: Android 8.0+ (`minSdk = 26`, `compileSdk = 35`), requests only network access (`INTERNET`).

---

## 2. Share Directly From Other Apps

Most reading, watching, and gaming on phones happens inside native apps where desktop browser extensions do not exist:

1. Tap **Share -> touched** inside **Qidian**, **Douban**, **Bilibili**, **WeRead**, **Steam Mobile**, or any mobile browser.
2. The app cleans up extra promotional text, extracts the work link and title, and opens `/share` on your active server (iOS and browser users can also paste links directly into `/share`).
3. Work details prefill automatically—falling back to on-device extraction when needed—so you can pick a tier, status, tags, and save in seconds.

---

## 3. Native Bridge (`window.TouchedNative`)

`window.TouchedNative` is injected **only** into pages belonging to your configured `touched.page` or `touched-node` server—never into external websites.

| Member | What It Does |
| --- | --- |
| `isNativeShell` | Always `true` inside the Android app |
| `platform` | `"android"` |
| `fetchPageMetadata(url)` | On-device metadata helper |
| `fetchPageHtml(reqId, url)` | Fetches basic head metadata (`<title>`, `<meta>`, canonical link, JSON-LD) directly on the phone while blocking local and private network addresses, limiting redirects (`5`) and size (`256 KB`) |
| `setStatusBarTheme(theme)` | Syncs the Android status bar icons with light and dark modes |
| `openServerSwitcher()` | Opens the server switcher dialog |

---

## 4. Switch to Your Self-Hosted `touched-node`

- Defaults to `https://touched.page`.
- Open the top-right account menu inside the app and tap **Switch Server** (or **Switch Node** on the connection screen).
- Enter your self-hosted `touched-node` `https://` address (e.g. `https://library.example.com`) or reset to default anytime. Release builds require HTTPS; Debug builds also allow local development addresses.

---

## 5. Build Locally from Source

Requires JDK 17, Android SDK Platform 35, and Gradle 8.10.2:

```bash
git clone https://github.com/touched-page/touched-android.git
cd touched-android
gradle testDebugUnitTest assembleDebug --no-daemon
# Output: app/build/outputs/apk/debug/app-debug.apk
```
