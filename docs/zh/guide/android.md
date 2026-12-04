# Android 薄壳客户端（`touched-android`）与 PWA `/share`

[`touched-page/touched-android`](https://github.com/touched-page/touched-android)（`AGPL-3.0-only` + `NOTICE`）是 `touched.page` 官方轻量级 Android WebView 薄壳客户端（手机桌面图标名为全小写 **`touched`**，与小写 `t.` 圆标视觉统一），同时适配 **`https://touched.page`** 主站与任意自建 **`touched-node`**。

客户端直接承载移动端原生质感 Web 外壳（0ms 悬浮底栏软切页、iOS 二级钻取 `/settings` 以及接入 **`https://catalog.touched.page/v1/extract` 84 源自动提取**的 **Mobile PWA `/share`** 快收页），再补齐手机浏览器缺失的两项能力：**系统 `ACTION_SEND` 分享一键收录** 与 **端侧零跨域元数据抓取**（`window.TouchedNative`）。

<img src="/screenshots/zh/mobile-share-light.png" alt="移动端 /share 链接自动提取收录（浅色）" class="tp-only-light-block" style="max-width:340px;width:100%;border-radius:16px;border:1px solid var(--tp-doc-frame-bezel);margin:16px 0;" />
<img src="/screenshots/zh/mobile-share-dark.png" alt="移动端 /share 链接自动提取收录（深色）" class="tp-only-dark-block" style="max-width:340px;width:100%;border-radius:16px;border:1px solid var(--tp-doc-frame-bezel);margin:16px 0;" />

---

## 1. 下载预览版安装包（APK）

直接从 GitHub Releases 下载官方构建的 APK：

- **直接下载（`v0.1.0-preview.1`）**：**[touched-android-v0.1.0-preview.1.apk](https://github.com/touched-page/touched-android/releases/download/v0.1.0-preview.1/touched-android-v0.1.0-preview.1.apk)**
- **发布页与校验值**：**[GitHub Release v0.1.0-preview.1](https://github.com/touched-page/touched-android/releases/tag/v0.1.0-preview.1)**
- **运行要求**：Android 8.0 及以上（`minSdk = 26`、`compileSdk = 35`），仅申请 `android.permission.INTERNET` 一项权限。

---

## 2. 系统分享直收（`ACTION_SEND` + `catalog.touched.page`）

手机上的阅读与追番主要发生在原生 App 里。`touched-android` 注册了系统 `ACTION_SEND`（`text/plain`）分享接收器（`ShareUrlExtractor.kt`）：

1. 在 **起点读书、豆瓣、Bilibili、微信读书、Steam 手机版** 或任意手机浏览器里，点击 **分享 → 更多 → touched.page**。
2. 客户端自动剥离 App 附加的推广口令，清洗出标准作品链接与标题，直达当前节点的 `/share?url=...&title=...&text=...` 页面（PWA 用户也可直接在 `/share` 粘贴作品链接）。
3. `/share` 优先调用 `https://catalog.touched.page/v1/extract` 解析 84 个认证来源元数据；遇本地或登录墙页面再回退手机端 `window.TouchedNative` 直抓（核心服务端零出站代理），几秒内即可选好档位、状态、标签并入库。

---

## 3. 端侧零跨域桥接协议（`window.TouchedNative`）

`NativeBridge.kt` **仅**向当前受信任节点同源页面注入 `window.TouchedNative`；外部作品链接一律通过 Chrome Custom Tabs 打开，绝不暴露桥接对象。

| 接口 / 属性 | 说明 |
| --- | --- |
| `isNativeShell: boolean` | 在 Android 薄壳内恒为 `true` |
| `platform: "android"` | 标识当前运行平台 |
| `fetchPageMetadata(url: string)` | 端侧元数据抓取辅助接口 |
| `fetchPageHtml(reqId: string, url: string)` | 由手机本地直接抓取目标网页，严格校验 `https://` 与公网 DNS/IP（拦截回环、私有网段、链路本地、CGNAT、ULA 与 IPv4 映射私有地址），最多跟随 `5` 次重定向，响应体限制在 `256 KB` 以内，仅提取 `<title>`、`<meta>`、`<link rel="canonical">` 与 `<script type="application/ld+json">` 回传给 `/share` |
| `setStatusBarTheme(theme: "light" \| "dark")` | 随网页明暗主题切换实时同步系统状态栏文字与图标对比度 |
| `openServerSwitcher()` | 唤起原生节点切换弹窗，在主站与自建节点间随时切换 |

---

## 4. 切换至自建 `touched-node` 节点

- 首次安装默认连接 `https://touched.page`。
- 在右上角头像下拉菜单中点击 **切换节点**（或在网络加载失败提示页点击「切换节点」）。
- 输入你的自建 `touched-node` `https://` 地址（如 `https://library.example.com`）即可切换，也可随时一键恢复默认主站。Release 构建强制 HTTPS；Debug 构建额外允许 `localhost`、`127.0.0.1` 与 `10.0.2.2` 本地联调。

---

## 5. 从源码本地构建

需要 JDK 17、Android SDK Platform 35 与 Gradle 8.10.2：

```bash
git clone https://github.com/touched-page/touched-android.git
cd touched-android
gradle testDebugUnitTest assembleDebug --no-daemon
# 构建产物位于：app/build/outputs/apk/debug/app-debug.apk
```
