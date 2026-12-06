---
title: 全平台客户端（touched）
description: 在 Windows、macOS、Linux、Android 与 iOS 上以独立应用使用 touched.page 与自建 touched-node，支持离线阅读、本机游戏扫描、系统分享入库、本地海报导出与应用内更新。
---

# 全平台客户端（`touched`）

[`touched-page/touched-app`](https://github.com/touched-page/touched-app)（`AGPL-3.0-only` + `NOTICE`）是 `touched.page` 官方跨平台客户端（应用名称为 **`touched`**），完整覆盖 **Windows、macOS、Linux、Android 与 iOS** 五个平台，同时适配 **`https://touched.page`** 主站与任意自建 **[`touched-node`](/zh/guide/self-hosting)**。

---

## 1. 获取与支持平台

全部五个平台的安装包均在 GitHub 公开构建与发布：

- **源码与发布页**：**[`touched-page/touched-app` Releases](https://github.com/touched-page/touched-app/releases)**
- **桌面端**：Windows、macOS 与 Linux
- **移动端**：Android（官方签名 APK）与 iOS（未签名 `.ipa`，可通过 [AltStore](https://altstore.io/)、[SideStore](https://sidestore.io/) 或 [Sideloadly](https://sideloadly.io/) 自签安装，并支持添加 Release 中的 `altstore-source.json` 源获取更新）

---

## 2. 桌面端体验（Windows / macOS / Linux）

- **一体化无边框窗口**：顶部导航栏与系统窗口融为一体，外观随深浅色主题自动同步，外部链接自动在系统默认浏览器中打开。
- **系统浏览器一键登录**：使用 Google、GitHub 或 Linux.DO 登录时调用系统默认浏览器完成授权，直接复用已有登录态和通行密钥，完成后自动回到 `touched`。
- **系统托盘与快捷键**：关闭窗口时可最小化到系统托盘静默运行，支持全局快捷搜索（`Alt+Shift+K` 一键唤出搜索与添加）及应用内快捷键（`Ctrl/⌘+K` 搜索、`Ctrl/⌘+,` 设置），随时可在「设置 → 应用与账号」中开关。
- **本机游戏库扫描与一键启动**：在 `/works/search` 添加作品页一键只读扫描本机已安装的 **Steam**、**GOG** 与 **Epic**（含 Heroic / Legendary）游戏，自动区分未入库与已在库中，支持按平台筛选并单项或批量入库；在个人媒体库与作品详情页中，已安装的游戏会直接显示「启动」按钮，点击即可通过原平台客户端启动。
- **系统原生通知**：应用打开或托盘后台运行时，有新评论、回复或关注会通过系统通知及时提醒（随时可在设置中开关）。

---

## 3. 移动端体验与快速 `/share`（Android / iOS）

手机上的读书、追番和逛游戏库大多发生在原生 App 中：

1. **Android 系统分享入库**：在 **起点读书、豆瓣、Bilibili、微信读书、Steam 手机版** 或任意浏览器中点击 **分享 → touched**，客户端会自动清理推广口令、提取作品链接并直达 `/share`，几秒内选好档位和状态即可保存。
2. **自然的返回手势**：支持 Android 系统返回手势与应用内页面逐级后退。
3. **iOS 与手机浏览器同样顺手**：在 iOS 或任意手机浏览器直接打开 `/share` 粘贴链接即可快速识别并入库。

<img src="/screenshots/zh/mobile-share-light.png" alt="移动端 /share 快速分享收录页（浅色）" class="tp-only-light-block" style="max-width:340px;width:100%;border-radius:16px;border:1px solid var(--tp-doc-frame-bezel);margin:16px 0;" />
<img src="/screenshots/zh/mobile-share-dark.png" alt="移动端 /share 快速分享收录页（深色）" class="tp-only-dark-block" style="max-width:340px;width:100%;border-radius:16px;border:1px solid var(--tp-doc-frame-bezel);margin:16px 0;" />

---

## 4. 离线阅读、本地海报导出、更新与节点切换

- **离线只读媒体库与随笔**：联网登录时自动在设备本地保存一份只读作品库与随笔副本，断网时也能直接搜索、按五档筛选并阅读自己的随笔；桌面托盘也可随时打开离线阅读器。
- **完整本地海报导出**：在海报工作室（`/@handle/poster`）生成排榜海报时，直接由设备本地读取封面并通过系统保存面板导出高清 PNG，不经过服务端图片代理。
- **跨平台深链（`touched://`）**：支持直接拉起客户端打开指定作品、主页、搜索、分享、写随笔、通知或设置页。
- **安静的应用内更新**：不在启动时弹窗打扰，随时可在「设置 → 应用与账号」手动检查更新——桌面端校验签名后一键更新并重启，Android 校验 APK 哈希后调用系统安装器升级，iOS 支持一键复制 AltStore / SideStore 源地址。
- **切换自建 `touched-node`**：默认连接 `https://touched.page`，在「设置 → 应用与账号」或离线页输入你的自建 `https://` 节点域名（切换前自动检查服务可用性），随时可一键恢复官方主站。

---

## 5. 从源码构建与反馈

```bash
git clone https://github.com/touched-page/touched-app.git
cd touched-app
cargo test --locked --manifest-path src-tauri/Cargo.toml -p touched-app-bridge
cargo install tauri-cli --version ^2 --locked
cargo tauri build
```

如需构建 Android 或 iOS 安装包，先运行一次 `cargo tauri android init` 或 `cargo tauri ios init`，再执行 `cargo tauri android build --apk` 或 `cargo tauri ios build`。

遇到问题或有改进建议，欢迎前往 **[`touched-page/feedback`](https://github.com/touched-page/feedback/issues)** 或直接在 **[`touched-page/touched-app`](https://github.com/touched-page/touched-app/issues)** 提交反馈。
