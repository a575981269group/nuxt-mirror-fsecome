# fsecome.com · Nuxt 3 1:1 镜像

> 对 **[fsecome.com](https://fsecome.com/)** 首页做 **原样镜像**：真实 DOM 结构、全部样式表、全部图片与字体资源、原始 URL 结构全部保留，再由 Nuxt 3 (SSR) 原样渲染。不是"照着设计稿重写"，而是把浏览器里渲染出的页面连同资源一起落盘。

![fsecome.com 首页 1440 视口截图](docs/cover.png)

## 镜像内容

| 项目 | 数值 |
| --- | --- |
| 源站 | https://fsecome.com/ |
| 页面标题（原样） | Small Home Appliance Manufacturer \| OEM/ODM \| Ecome |
| 首屏 H1（原样） | — |
| 样式表 | 41 个（原顺序注入） |
| 本地化资源 | 256 个文件（图片 / 字体 / CSS） |
| 镜像正文体积 | 252 KB（结构化 DOM 快照） |
| 抓取时整页高度 | 8564 px |

## 还原方式

1. **渲染态抓取**：无头 Chrome 以 1440×1000 打开源站，等待网络与首屏稳定后滚动整页触发懒加载，再把 `data-src / data-lazy-src / data-original / data-srcset` 提升为真实属性。
2. **资源落盘**：通过响应拦截保存所有 `stylesheet / image / font` 响应；CSS 内相对 `url()` 按"相对该 CSS 自身 URL"重新解析并改写为本地路径。
3. **二遍补抓**：扫描 DOM 与 CSS 中残留的远程图片 / 字体地址（含 CDN 域名），按文件名命中已有资源或重新下载，全部本地化。
4. **字体还原**：识别样式中出现但页面未提供 `@font-face` 的字体族（Montserrat / Open Sans / Roboto / Playfair Display / Poppins / Roboto Slab / Ubuntu / Cantarell / Lexend Deca），从 Google Fonts 取回同族 woff2 并生成本地 `fonts-extra.css`，保证字形与字宽和原站一致。
5. **Nuxt 3 组装**：`pages/index.vue` 用 `v-html` 渲染镜像 DOM，`nuxt.config.ts` 按原顺序注入原样式表、`html/body` 的 class 与 `lang`、原始 `<title>`；资源挂在 `public/` 下，保持原站路径形态。
6. **静态化取舍**：镜像页剥离原站脚本与内联 `on*` 事件（它们会请求已不存在的接口并抛错），因此轮播、视差滚动位移等纯前端交互不再运行，其余版式、配色、图片与排版完全按原样呈现。

## 本地运行

```bash
pnpm install
pnpm dev        # http://localhost:3000
pnpm build && pnpm start
```

## 目录结构

```
nuxt-mirror-fsecome/
├─ pages/index.vue              # 渲染镜像 DOM
├─ assets/mirror.json           # 抓取到的正文快照（原样）
├─ public/fsecome/assets/       # 256 个本地化资源
├─ nuxt.config.ts               # 标题 / html / body 属性 / 样式表顺序
└─ docs/                        # 桌面与移动端截图
```

## 双视口验证

| 检查项 | 桌面 1440×1000 | 移动 390×844 |
| --- | --- | --- |
| HTTP 状态 | 200 | 200 |
| 页面高度 | 8559 px | 12109 px |
| 横向溢出 | 0 px | 14 px |
| 图片数量 / 坏图 | 44 / 0 | 44 / 0 |
| 控制台错误 | 0 | 0 |
| 文本长度 | 5132 | 5008 |

`nuxt build` 通过（Nitro node-server 产物），两个视口均为 200 且无坏图、无脚本错误。

## 更多截图

<details><summary>桌面整页截图（1440 宽，全高）</summary>

![桌面整页](docs/preview.png)

</details>

<details><summary>移动端截图（390 × 844，全高）</summary>

<img src="docs/preview-mobile.png" alt="移动端整页" width="360" />

</details>

## 说明

本仓库是对公开站点 [fsecome.com](https://fsecome.com/) 首页的技术性存档与 Nuxt 3 迁移演示，用于研究其信息结构、版式与前端资源组织方式。原始品牌、文案、图片与字体归其各自所有者，仓库不用于商业用途；如需下线请提 issue。
