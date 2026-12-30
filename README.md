# Wilson’s Studio

Wilson 的中英双语个人设计作品集，基于 Next.js App Router、TypeScript 与 Tailwind CSS 构建。默认进入 `/zh`，英文版位于 `/en`，支持浅色/暗黑模式。

## 安装与运行

要求 Node.js 22.13 或更高版本。

```bash
npm install
npm run dev
```

打开 `http://localhost:3000`。生产构建可运行：

```bash
npm run build
npm start
```

## 替换作品内容与图片

作品数据统一存放在 `data/projects.ts`。项目通过 `slug` 生成详情页，可附双语说明和画廊。

V2.0 将四个未公开项目保留在数据中，但不列出占位封面。原链接会显示未公开提示。当前展示《折射》《半影》两张 SVG 封面习作及 AI 静物模拟对比。两个交互原型由独立的 /zh/lab 与 /en/lab 入口展示。

发布真实作品：把已获公开授权的图片放入 public/images/projects/，在 data/projects.ts 为对应项目设置 coverImage、size: [宽, 高]、galleryImages、双语 content、年份及工具，移除 placeholder 标记（原始数组使用 i < 4，注意只放行准备好的项目）。首个带 comparison 且非习作的项目会自动替代首页双联图与数字暗房素材。静态输出会公开 public 内所有文件，未获授权的原图不要放进去。

建议图片使用 JPG 或 WebP，封面保持 4:3 或 16:9，宽度至少 1600px。画廊图片可以使用不同宽高比。

## 动效与修图对比

全站透明点云背景由 `components/motion-art.tsx` 绘制，无文字、卡片和底色，不接收点击。几何预计算，每帧仅提交两次路径绘制；桌面最多 840 点、24fps，画布不超过 90 万像素。首次短暂播放后停止，鼠标移动时短时响应；滚动、拖动、切换后台时停绘。触屏和“减少动态效果”模式显示静态 W；Canvas 不可用时显示静态矢量回退。

滚轮和触控使用浏览器原生滚动。支持视图时间线的浏览器会轻微渐显章节。画廊在桌面循环播放，悬停、切换后台或离屏时停帧，窄屏和减少动效模式手动浏览；GSAP 仅用于作品封面转场。

作品卡片通过 `components/project-transition.tsx` 将封面连续展开到详情页。动画仅在普通站内导航时触发，支持键盘，保留新标签页打开行为；减少动态效果时直接导航。转场中断、窗口缩放及超时会清理临时图层。

`components/image-comparison.tsx` 支持鼠标、触控、键盘方向键、Home / End 和重置。滑块使用原生输入并直接更新裁切变量，不在拖动时重渲染 React 图片组件。当前为明确标注的交互演示，不能作为真实修图成果。替换为真实案例时，在 `data/projects.ts` 的修图项目中配置：

```ts
coverImage: "/images/projects/finished.webp",
size: [1600, 1200],
comparison: {
  beforeSrc: "/images/projects/original.webp",
  // 可选：真实中间稿。与最终稿、原图尺寸一致。
  stages: [{ label: { zh: "基础调整", en: "Base edit" }, src: "/images/projects/base.webp" }],
},
```

两张图应使用相同构图、尺寸和对齐位置。首页优先展示已配置素材的修图项目，否则显示标注为 AI 生成的模拟对比；没有配对素材的详情页只链接到独立演示，不把模拟图嵌入为案例。

演示素材：`public/images/demos/cobalt-glass.webp`，由内置 ImageGen 生成并压缩为 WebP。`cobalt-glass-before.webp` 为相同素材的预计算饱和度、对比度和亮度变化，取代浏览器运行时 CSS 滤镜。提示词：无品牌钴蓝玻璃香水瓶、拉丝金属瓶盖与曲面金属片，暖色石灰岩，侧光、真实玻璃折射、商业静物摄影，横向 4:3；无文字、标识或水印。

## 创意工具过程演示

两个工具详情页共用 `components/creative-tool-demo.tsx`：配色演示观察、色板、应用三个步骤；情绪板演示收集、编排、方向三个步骤。内容与预设色板在 `data/tool-demos.ts`，作品通过 `data/projects.ts` 的 `demo` 字段选择 `palette` 或 `moodboard`。

桌面首次进入视口时自动演示一次，使用两个定时器、总长 2.4 秒，无持续循环、无逐帧 JavaScript。可暂停、重播、手动选择步骤及预设方向；离屏、切换后台时取消待执行步骤。触屏与减少动态效果模式默认显示结果，手动操作仍然可用。静态卡片封面和交互原型共用 `components/tool-composition.tsx`。

这些是有明确标注的概念原型，使用既有 AI 参考素材与固定色板，没有图片上传、自动取色或生成后端。替换真实工具功能前，应保留此说明。

## 修改邮箱

在 `components/copy-email.tsx` 中修改 `email` 常量即可更新邮箱。联系内容已经合并至“关于我”页面，邮箱支持一键复制；旧的 `/contact` 地址会自动跳转到该区域。

## 部署

现有站点使用 OpenAI Sites。运行 `npm run build:sites` 生成 `out/`，运行 `node scripts/check-static.mjs` 检查页面、锚点和资源。此路径使用 Next 静态导出，不依赖 Worker 或图片优化服务。Vercel 仍使用 `npm run build`，分享主域名为 https://wilsons-studio.vercel.app。沿用 `.openai/hosting.json` 声明的站点及既有访问范围，以同一份源码和构建产物创建新版本。切换域名前，在 `lib/site-metadata.ts` 核对正式分享域名。

## 主要目录

```text
app/[lang]/                 双语页面与路由
app/[lang]/portfolio/[slug] 动态作品详情页
components/                 导航、页脚、主题切换、作品卡片
data/projects.ts            作品数据
lib/i18n.ts                 界面双语文案
public/images/projects/     作品图片
```
