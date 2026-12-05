# Android 客户端（`touched`）与手机 `/share`

[`touched-page/touched-android`](https://github.com/touched-page/touched-android)（`AGPL-3.0-only` + `NOTICE`）是 `touched.page` 官方轻量级 Android 客户端（桌面图标名为 **`touched`**），同时适配 **`https://touched.page`** 主站与任意自建 **`touched-node`**。

它将移动端网页体验和快速 **`/share`** 收录页结合在一起，并补齐手机浏览器缺少的两项实用能力：**从其他 App 直接分享入库** 与 **本机直接读取网页基础信息**。

<img src="/screenshots/zh/mobile-share-light.png" alt="移动端 /share 快速分享收录页（浅色）" class="tp-only-light-block" style="max-width:340px;width:100%;border-radius:16px;border:1px solid var(--tp-doc-frame-bezel);margin:16px 0;" />
<img src="/screenshots/zh/mobile-share-dark.png" alt="移动端 /share 快速分享收录页（深色）" class="tp-only-dark-block" style="max-width:340px;width:100%;border-radius:16px;border:1px solid var(--tp-doc-frame-bezel);margin:16px 0;" />

---

## 1. 下载正式版安装包（APK）

直接从 GitHub Releases 下载官方签名安装包：

- **直接下载（`v0.1.0`）**：**[touched-android-v0.1.0.apk](https://github.com/touched-page/touched-android/releases/download/v0.1.0/touched-android-v0.1.0.apk)**
- **发布说明与校验值**：**[GitHub Release v0.1.0](https://github.com/touched-page/touched-android/releases/tag/v0.1.0)**（或查看[最新版本](https://github.com/touched-page/touched-android/releases/latest)）
- **系统要求**：Android 8.0 及以上（`minSdk = 26`、`compileSdk = 35`），仅申请联网权限（`INTERNET`）。

---

## 2. 从其他 App 直接分享入库

手机上的看书、追番和逛游戏库大多发生在原生 App 中：

1. 在 **起点读书、豆瓣、Bilibili、微信读书、Steam 手机版** 或任意浏览器中，点击 **分享 → touched**。
2. 客户端会自动清理分享文案里的推广口令，提取作品链接和标题，直接打开当前站点的 `/share` 页面（手机浏览器用户也可以直接在 `/share` 粘贴链接）。
3. 作品信息自动填充（需要时自动回退到手机端本地读取），几秒内选好档位、状态和标签即可保存。

---

## 3. 原生桥接能力（`window.TouchedNative`）

`window.TouchedNative` **仅**注入到你当前配置的 `touched.page` 或 `touched-node` 站点页面，不会暴露给外部网站。

| 成员 | 说明 |
| --- | --- |
| `isNativeShell` | 在 Android 客户端内恒为 `true` |
| `platform` | `"android"` |
| `fetchPageMetadata(url)` | 端侧元数据读取辅助方法 |
| `fetchPageHtml(reqId, url)` | 由手机本地直接读取目标网页的基础头部信息（`<title>`、`<meta>`、规范链接与 JSON-LD），自动拦截本机和内网地址，限制重定向次数（`5`）与体积（`256 KB`） |
| `setStatusBarTheme(theme)` | 随明暗主题自动同步系统状态栏文字与图标颜色 |
| `openServerSwitcher()` | 打开原生节点切换弹窗 |

---

## 4. 切换到自建 `touched-node`

- 默认连接 `https://touched.page`。
- 在右上角头像菜单中点击 **切换节点**（或在连接失败页面点击「切换节点」）。
- 输入你的自建 `touched-node` `https://` 域名（如 `https://library.example.com`）即可切换，也可随时一键恢复默认主站。正式版要求 HTTPS；调试版支持本机地址联调。

---

## 5. 从源码本地构建

需要 JDK 17、Android SDK Platform 35 与 Gradle 8.10.2：

```bash
git clone https://github.com/touched-page/touched-android.git
cd touched-android
gradle testDebugUnitTest assembleDebug --no-daemon
# 输出路径：app/build/outputs/apk/debug/app-debug.apk
```
