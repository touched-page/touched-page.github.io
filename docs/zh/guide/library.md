# 个人媒体库、站内目录搜索与五档排榜

每个人的个人空间（`/@handle`）由三个清晰的标签构成：**`我`**、**`随笔`** 与 **`库`**（访问他人空间时，首栏自动切为无性别的 **`TA`**）。桌面端提供 Playnite + Emby 风格的双栏媒体工作台，移动端切换为原生 App 质感的无外框阅读框架。

---

## 1. 四层正交整理模型

不同媒介的消费节奏差异很大，强行套用写死的 `watching / dropped` 枚举总显得别扭。`touched.page` 用四层互相独立的结构覆盖游戏、影视、书籍与声音：

| 层级 | 关系 | 作用 |
| --- | --- | --- |
| **7 个系统列表** | 单选互斥 | `收藏`（`ready`）、**主观五档**（`5`–`1`）、`归档`（`archive`，永久仅本人可见，不进入任何公开页、排榜、发现流或导出海报） |
| **自定义主题清单** | 多选共存（最多 50 个） | 可分享 `/t/:topicId` 片单，支持三态可见性（公开 / 仅凭链接 / 私密）、主题专属评语（`contextNote`）与独立 1–5 档主题评分（`topicScore`，与 `#标签` 彻底解耦） |
| **个人 `#标签`（Tags）** | 多选共存（每作最多 50 个） | 纯个人视角元数据，如 `#CRPG`、`#时间循环`、`#悬疑`；`/works/:id` 仅在 `>= 3` 名合资格用户独立标出时才显示社区多数共识 `#标签` |
| **自由状态文本** | 自由文本（`<= 120` 字） | 用自己的话记录真实状态，如「全结局通关」「13 集看完」「常听专辑」 |

### 主观五档（可在 `/settings` 自由改名）

- **简体中文**：`夯`（5）· `顶级`（4）· `人上人`（3）· `NPC`（2）· `拉完了`（1）
- **繁體中文**：`夯`（5）· `頂級`（4）· `人上人`（3）· `NPC`（2）· `拉完了`（1）
- **英文 / 日文 / 韩文**：`S`（5）· `A`（4）· `B`（3）· `C`（2）· `D`（1）

你可以在 `/settings` 为全局五档自定义名称，也可以为任意主题清单单独命名一套档位标签。

---

## 2. 免扩展直收与站内联邦目录搜索（`/works/search`）

无需先装浏览器扩展就能立刻往库里加作品。点击媒体库顶部的 **`+`** 或打开 **`/works/search`**（顶栏胶囊 `库　搜索　新建`），即可在同一界面粘贴任意作品链接或检索站内与外部开放目录：

- **粘贴链接直收（`https://catalog.touched.page/v1/extract`）**：支持直接粘贴 **84 个认证权威来源** 的作品链接（与 NeoDB 全量对齐，并深度覆盖中日韩图书网文与轻小说：起点、番茄、微信读书、晋江、刺猬猫、SF、读墨、RanobeDB、BookWalker、角川/电击文库、Novelpia、Naver Series、Open Library、Goodreads；Steam、GOG、VNDB、DLsite、Getchu、ErogameScape、2DFan；IMDb、AniList、MAL、Letterboxd、TheTVDB；Apple Music、MusicBrainz、Spotify、Bandcamp 与播客 RSS）。三层防 SSRF 提取器自动解析标题、封面、作者与年份，遇 Cloudflare/登录墙时诚实提示 `challenge_blocked` 并引导使用扩展。
- **10 个免密钥联邦源 + 浏览器直连开放 API**：通过 `catalog.touched.page/v1/keyless/search` 搜索 **RanobeDB、成为小说家吧、Open Library、MangaUpdates、AniList、IMDb、MAL (Jikan)、GOG、Apple Podcasts、MusicBrainz**，并与浏览器直连的 **Bangumi、VNDB、iTunes / Apple Music、Google Books**（及本地自备 **TMDB / OMDb** 密钥、边缘 Steam/IGDB）合并去重。
- **核心服务端零外部出站与「关联已有」**：打字只过滤本地 WorkDB，零按键风暴；核心服务端仅承担纯 SQL `/works/catalog-overlay` 与带 HMAC 校验的 `/works/catalog-materialize`，**发出 0 次外部目录请求**。点击 **`+ 入库`** 懒写入新作品，或点击 **`关联已有`** 将新来源合并到已有作品。

<img src="/screenshots/zh/url-extract-light.png" alt="粘贴链接直收（浅色）" class="tp-only-light-block" style="border-radius:12px;border:1px solid var(--tp-doc-frame-bezel);margin:16px 0;" />
<img src="/screenshots/zh/url-extract-dark.png" alt="粘贴链接直收（深色）" class="tp-only-dark-block" style="border-radius:12px;border:1px solid var(--tp-doc-frame-bezel);margin:16px 0;" />

---

## 3. 双概念内容模型、随笔实时卡片与作品详情页

全站严格收敛为 **评价（`Reviews`）** 与 **随笔（`Posts`）** 两类内容：

1. **评价（`1 人 × 1 作品 = 1 条单一真相源记录`）**：
   - 直接存储在 `user_work_states`，所有公开端（`/works/:id`、发现首页、`/@handle`、`touched.json`、`rss.xml`）**严格要求 `1..5` 档位评分**（非 `ready`/`archive`）；未打分 `ready` 收藏即使填了草稿笔记也仅留在本人媒体库内。
   - 支持最多 `2,000` 视觉宽度单位（约 1,000 汉字 / 2,000 英文字符），首行不超过 99 汉字自动呈现为衬线金句，正文在下方折叠展开；永久禁评（`403`）仅保留克制点赞心形（`0` 赞隐藏数字）。
2. **随笔（`Posts`）与正文内嵌实时水合 `<touched-work-card>`**：
   - 标题必填的 Markdown 长文（最多 `50,000` 字），在独立写作页（`/@handle/blog/new`）撰写，可关联 `0–N` 部跨媒介作品，默认开放评论并输出标准 RSS（`/@handle/rss.xml?scope=all|posts|reviews`）。
   - 正文内嵌入的作品卡片 **`<touched-work-card>`** 在页面渲染时自动水合，实时同步作者最新的五档评分、自由状态、来源圆标与个人封面覆盖，无需回去手改旧随笔。

<img src="/screenshots/zh/article-reader-light.png" alt="随笔正文内嵌实时水合作品卡片（浅色）" class="tp-only-light-block" style="border-radius:12px;border:1px solid var(--tp-doc-frame-bezel);margin:16px 0;" />
<img src="/screenshots/zh/article-reader-dark.png" alt="随笔正文内嵌实时水合作品卡片（深色）" class="tp-only-dark-block" style="border-radius:12px;border:1px solid var(--tp-doc-frame-bezel);margin:16px 0;" />

在 **`/works/:id`** 作品详情页，Emby 剧场头图常驻顶部（当 `>= 3` 名合资格用户独立标出时展示最多 5 个社区共识 `#标签`），下方为 **`评价 (N) | 随笔 (M)`** 双 Tab，共享零白屏无刷新三态排序（**同频优先 | 最新 | 最热**）、五档筛选与默认 **2 列卡片式 ⇄ 多行列表** 切换。

---

## 4. 桌面工作台、Tab 3 个人元数据覆盖与移动端外壳

### 桌面端（`> 768px`）
- **Playnite 左树 + Emby 右舞台**：左侧顶栏简洁双按钮（`排榜` + `+`）、三条下划线标签（**按评价 · 按主题 · 按时间**）、紧凑毛玻璃筛选弹层（单选主题范围并内置「管理」弹窗入口），归档区沉底隔离。
- **Tab 3 个人元数据覆盖（`/@:handle/works/:id/edit?tab=media`）**：仅本人已入库作品可编辑「媒体」页，支持独立覆盖个人显示标题、媒介/二级分类、作者/制作方、发行年份、封面/背景图地址与个人 NSFW 分级，提供 **`48×72px` 多来源封面拾取器**（仅对本人空间与 `/t/:id` 生效，绝不污染公共 WorkDB），并支持库内重复条目合并、撤销及来源拆分。

<img src="/screenshots/zh/work-edit-meta-light.png" alt="作品编辑 Tab 3 个人元数据覆盖与多源封面拾取器（浅色）" class="tp-only-light-block" style="border-radius:12px;border:1px solid var(--tp-doc-frame-bezel);margin:16px 0;" />
<img src="/screenshots/zh/work-edit-meta-dark.png" alt="作品编辑 Tab 3 个人元数据覆盖与多源封面拾取器（深色）" class="tp-only-dark-block" style="border-radius:12px;border:1px solid var(--tp-doc-frame-bezel);margin:16px 0;" />

- **84 个认证来源圆标与纯净私密锁头**：主流平台采用 Simple Icons 官方矢量 path，搭配饱满几何字标（`VN`、`ES`、`DL`）；私密条目只显示纯净单色锁头图标。
- **本人专属 WebSocket 实时同步（`/api/me/ws`）**：登录本人打开 `/@handle` 时自动建立鉴权 WS 连接；你在浏览器扩展、手机端或 MCP 新收录作品后，页面静默局部替换 `<main>`（保留滚动位置，并在输入中、弹窗开启或排榜未保存时自动挂起）。
- **访客同频视图**：在毛玻璃筛选弹层顶部一键切换 **全部 · 共同品味 · 未看宝藏**，原地 AJAX 点击 **收藏到我的库**。

### 移动端（`<= 768px`）
- **原生 App 软切页外壳**：底部悬浮液态玻璃胶囊提供 0ms 按下高亮、预拉取与按路由匹配的骨架屏；首页与库/随笔工具栏支持统一智能吸顶。
- **无外框细线列表与 PWA `/share`**：0.0px 对称单行 `36px` 工具栏（搜索 + 统一毛玻璃筛选 + `+` + `⋯`）、完整片名不截断、次行 `[档位] 状态 · 日期`、纯锁头私密标、PWA `/share` 接入 `catalog.touched.page` 自动提取，彻底隐藏传统网页页脚。
- **移动端 `/settings`（iOS 二级钻取方案 A）**：首屏仅展示极简账号摘要卡 + 4 行单色图标分组卡片（**资料与评价**、**扩展与密钥**、**数据与协议**、**应用与账号**），点进单区子页带吸顶 `‹ 设置` 返回栏，零盒中套盒。

---

## 5. 画廊胶囊五档排榜墙（`/t/:topicId`、TierMaker 与海报工作室）

- **分享主题页（`/t/:topicId`）**：仅取非 NSFW、非私密作品生成 `128×128px` 2×2 封面拼接，展示 `80×120px` 编号曲目单，支持无刷新 **`列表 | 排榜`** 切换（`?view=list|tier`）与 **公开 / 仅凭链接（`noindex`）/ 私密（`404`）** 三态控制。
- **画廊胶囊五档排榜墙（`TierMaker`、访客排榜墙与 `/t/:id?view=tier`）**：桌面端告别笨重实心色块，采用 **`96px` 半透明左侧玻璃档位轨**（轻盈发光档位胶囊 + 计数字样）、等高五档行高（`calc(var(--tm-poster-h, 104px) + 20px)` 让五档同屏完整呈现）、只读排榜墙采用紧凑 **`88×132px`** 海报，悬停海报弹出共享 **`#tp-tier-hover-card`** 悬浮信息卡；移动端 `/t/:id?view=tier` 自动呈现 3 列海报画廊配顶部玻璃档位胶囊。
- **海报工作室（`/@handle/poster`）**：采用纯文本 **`[ 库  海报 ]`** 液态玻璃胶囊，导出高清 PNG 并默认自动模糊或排除 NSFW 封面。
