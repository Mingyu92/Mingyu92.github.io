# SHIYUAN — AI Native 个人简历与作品集

喻诗媛的个人网站：7 个页面 + 一个基于站内知识库的 AI 数字分身。视觉是 Bold Graphic / Neo-Brutalism，内容与代码完全分离。

- 本地地址：<http://localhost:3100>
- 技术栈：Next.js 15（App Router）+ React 19 + TypeScript + 手写 CSS；无数据库、无登录、无后台。
- 数据：全部在 `content/`（JSON / Markdown），改内容不用碰页面代码。
- AI：服务端调模型（SSE 流式），支持任意 OpenAI 兼容服务与 Claude；没配密钥时自动进入**明确标注的演示模式**。

---

## 1. 本地运行

```bash
cd D:\shiyuan-site
npm install
npm run dev
# http://localhost:3100
```

生产模式：

```bash
npm run build
npm start
# http://localhost:3100
```

Node 版本建议 20+（本机 24 已验证）。

---

## 2. 页面

| 路由 | 内容 |
|---|---|
| `/` | 首屏 SHIYUAN、求职定位、两个核心项目、AI LAB 入口、ASK ME、荣誉、联系 |
| `/about` | 个人介绍、教育、成长时间线、工作方式、核心优势、现在在做什么 |
| `/works` | 两个核心项目的案例索引 |
| `/works/knowledge-graph` | 材料知识图谱：用户需求与证据、竞品格局、NiTi 场景示意、产品方案、Agent 产品设计、关键决策、评测与 Bad Case、界面示意、指标口径、成果、迭代 |
| `/works/compliance` | 金融合规审核（离线评测 个人项目）：业务背景、三层合规要求、产品方案、事前/事中/事后流程、审核策略、关键决策、离线评测、评测结果示意、成果、迭代 |
| `/lab` | 四个维度（产品设计与开发 / Skill 创作 / Agent 与自动化 / AI × 专业场景）：16 件作品、10 个自研 Skill（功能型 6 / 辅助型 4）、3 条工作流；每件写清需求 / 功能 / 效果，区分 AI 功能型与 AI 辅助开发，截图可放大 |
| `/honors` | 39 条荣誉分三层：代表性荣誉、学术与综合荣誉、完整荣誉档案（分类筛选、统一卡片、证书放大查看） |
| `/ask` | 数字分身多轮问答（带引用与作品卡片）+ JD 匹配分析 |
| `/contact` | 邮箱 / 电话 / 微信 / GitHub / 简历下载 / 二维码位 |
| `/resume` | 内嵌正式简历 PDF，可下载 / 新窗口打开 |

---

## 3. 目录

```
app/                页面与 API 路由
  api/chat/         SSE 流式问答（检索 → 模型 → 引用）
  api/match/        JD 匹配（模型返回 JSON；失败/无密钥时启发式降级）
  api/status/       当前模型配置状态
components/         Nav / Footer / Reveal / 图表 / 聊天 / 荣誉墙 / Lab
content/            所有个人内容（JSON + knowledge/*.md）
lib/                类型、内容加载、检索、模型适配、演示模式
public/             字体、照片、证书、简历 PDF、二维码
scripts/            荣誉导入、知识库编译、二维码、浏览器验收
```

---

## 4. 模型配置（密钥只在服务端）

复制 `.env.example` 为 `.env.local`（或直接在部署平台配置环境变量）：

```bash
cp .env.example .env.local
```

### 智谱 GLM（默认推荐，免费档可用）

```env
LLM_PROVIDER=zhipu
LLM_API_KEY=你的key
LLM_MODEL=glm-4.7-flash
```

也接受 `ZHIPU_API_KEY`。

### DeepSeek

```env
LLM_PROVIDER=deepseek
LLM_API_KEY=sk-...
LLM_MODEL=deepseek-chat
```

也接受 `DEEPSEEK_API_KEY`。

### Claude（官方 SDK）

```env
LLM_PROVIDER=anthropic
ANTHROPIC_API_KEY=sk-ant-...
LLM_MODEL=claude-opus-5-5
```

### 任意 OpenAI 兼容服务（Moonshot / Qwen / SiliconFlow / Ollama / vLLM）

```env
LLM_PROVIDER=custom
LLM_BASE_URL=https://api.example.com/v1
LLM_API_KEY=...
LLM_MODEL=...
```

### 没配密钥会怎样

- `/ask` 顶部会显示 **「演示模式 · 未配置模型」**。
- 回答由站内检索 + 模板生成，仍然带引用卡片，并在正文第一行注明「演示模式」。
- `/api/match` 用关键词启发式给出粗略匹配，明确标注「演示模式 · 关键词匹配」。
- 模型调用失败时会自动降级到演示答案，并提示「已切换为站内知识库检索结果」，不会白屏。

### 安全

- 密钥只被 `app/api/*` 读取，不会进入浏览器包。
- 聊天接口有简单的内存限流（每 IP 每分钟 24 次），适合个人站点；多实例部署时如需严格限流请换 Redis。
- 不记录对话内容；仅在服务端日志里记录模型调用错误。
- 系统提示限定「只依据站内资料回答，不知道就说不知道」，避免编造经历。

---

## 5. 怎么更新内容

### 个人信息 / 联系方式 / 导航

编辑 `content/site.json`：姓名、定位、状态、邮箱、电话、微信、简历路径、导航、跑马灯。

### 关于我

`content/about.json`：介绍、教育、时间线、特点、优势、现在在做什么、照片路径。

照片替换：把新图放到 `public/images/portrait.jpg`（建议 3:4，≤1200px 宽），或改 `about.json` 里的 `photo.src`。

### 项目

`content/projects.json`。每个项目包含：

- `positioning`：目标用户（who / scene / pain）、需求拆解、已有做法与不足
- `solution`：产品架构（`architecture`）、用户使用流程（`userFlow`）、功能模块（`modules`）
- `decisions`：关键决策（`tag / title / body / lesson`）
- `metricGroups`：分组指标口径（构建总量 / 过程指标 / 端到端问答等，不混用）
- `charts`：数据图表；知识图谱用 `coverage / zero`，合规用 `f1 / paraphrase / confidence`
- `outcomes`、`iterations`、`stack`、`links`、`statusTag`、`dataNote`
- 可选深挖字段：`atAGlance`、`scopeNote`、`demandEvidence`、`scenario`、`landscape`、`agent`、`evals`（KG）；`background`、`complianceLayers`、`lifecycle`、`strategy`（合规）；由 `components/CaseExtras.tsx` 渲染
- 产品界面示意由 `components/ProjectShowcase.tsx` 按 slug 渲染（示例数据均已标注）

新增项目：在数组里加一项，`/works` 和 `/works/[slug]` 会自动生成（如果展示组件不同，在 `ProjectShowcase.tsx` 里加对应渲染）。

### AI LAB

`content/lab.json`。每个维度（产品 / Skill / Agent / 场景）下的每个案例必须写清：

- `need` 真实需求 / `func` 做了什么功能 / `effect` 带来什么效果
- `kindKey`：`ai`（AI 功能型）或 `assisted`（AI 辅助开发，运行时不带 AI）或 `skill`
- `status` 当前状态
- 可选：`image`（真实截图，按原比例展示、可放大）、`links`、`skills`（可带 `role: "功能型" | "辅助型"`）、`skillRoleSummary`、`comparison`（处理前后对比，须标明模拟数据）、`workflow`（工作流可视化步骤）

不要只写工具名；不要公开具体商业活动、客户、销售、伙伴拓展、收入或私人业务信息。

### 荣誉

源数据是桌面上的获奖统计表。重新导入：

```bash
python scripts/import_honors.py "<获奖统计.xlsx 路径>"
```

脚本会：

1. 读「获奖记录」工作表，自动分类（竞赛 / 科研 / 奖学金 / 证书）；
2. 从 xlsx 的 drawing XML 里提取嵌入的证书图片，压缩到 `public/honors/`；
3. 生成 `content/honors.json`（`representative` 指定代表性荣誉，`rankings` 为无证书的学业排名条目）。

需要 Python + `openpyxl` + `Pillow`。如果只改文字，也可以直接改 `content/honors.json`。

### 知识库（ASK ME 的资料来源）

`content/knowledge/*.md`，每篇开头是 frontmatter：

```md
---
id: kg-decisions
title: 知识图谱项目的关键决策与取舍
tags: 知识图谱, 决策, 取舍, 分块, 覆盖率, 评测
type: project
href: /works/knowledge-graph
weight: 1.4
---
正文……
```

改完运行：

```bash
npm run build:knowledge
```

`dev` / `build` 会自动先跑一次。检索是中文 bigram + 英文词 + IDF 的轻量方案，适合几十到几百个片段；如果以后知识库很大，再换向量检索。

### 简历

- 正式投递：直接替换 `public/resume.pdf`。
- `/resume` 内嵌展示这份 PDF，**不在站内另存文字版**，避免与投递版本不一致。
- 页面会提示「以 PDF 为准」，不会压缩或改写。

### 二维码

`/contact` 的二维码是动态生成的：`/api/qr` 按 `SITE_URL`（没配就用当前请求域名）实时出图，部署后自动指向正式域名，无需手工替换。

如果要放到简历 PDF 角落，导出一张 PNG：

```bash
npm run qr -- https://your-domain.com
# -> public/qr.png
```

---

## 6. 部署（GitHub Pages，免费）

- 线上地址：<https://mingyu92.github.io/>（固定不变，二维码 `public/qr.png` 指向它）
- 仓库：`github.com/Mingyu92/Mingyu92.github.io`（公开，main 分支）
- 自动发布：`.github/workflows/deploy.yml`。push 到 main 后，GitHub Actions 自动 `npm ci` + 静态导出（`STATIC_EXPORT=1`，构建时移除 `app/api`）+ 发布到 GitHub Pages，约 1–2 分钟生效。
- 线上是**静态导出**：没有 `/api/*`，也不配置任何模型密钥。`/ask` 的问答与 JD 匹配自动退回到浏览器端的站内知识库检索（「演示模式」），引用卡片与结果结构一致。
- 二维码：`public/qr.png`（1200×1200，指向线上地址）；`/contact` 页直接引用它。改了域名才需要重跑 `npm run qr -- https://新域名`。

### 日常更新（地址和二维码都不变）

```bash
cd D:\shiyuan-site
# 改 content/ 或 public/ 里的内容后
git add -A
git commit -m "update content"
git push
```

推到 main 即自动重新部署，不需要登录任何平台或手工上传。先看本地效果用 `npm run dev`（http://localhost:3100）。

注意：

- 不要提交 `.env.local`、`SITE-CONTENT-AUDIT.md`、`CONTENT-REVISION-*.md`（已在 `.gitignore`）。
- 替换 `public/resume.pdf` 前先清掉 PDF 批注；荣誉证书图片里的身份证号等要打码（`h-04-1.jpg`、`h-05-1.jpg`、`h-18-1.jpg` 已打码）。
- 需要真实大模型回答时：本地/自有服务器运行 `npm run build && npm start` 并配置 `.env.local` 里的 `LLM_*`；纯静态托管无法保存密钥，也不应把密钥放进浏览器。

### 其他方式（保留）

- Docker：`docker build -t shiyuan-site .` 后 `docker run -d -p 3100:3100 --env-file .env.local --name shiyuan-site shiyuan-site`。
- 自有 VPS：`npm ci && npm run build && NODE_ENV=production npm start`，Nginx 反代 3100（SSE 需 `proxy_buffering off;`）。
- Vercel：默认 `*.vercel.app` 在中国大陆通常无法直连，不作首选。

---

## 7. 自测 / 验收

已经做过的验收（2026-12-14）：

- 桌面 1440×950 与手机 390×844 全站截图；无横向溢出；无控制台报错。
- 导航、移动端菜单、项目详情、图表切换、Lab 筛选与展开、荣誉筛选 / 时间轴 / 证书弹窗、聊天流式回答与引用卡片、JD 匹配结果。
- 演示模式与真实模型（本地 mock OpenAI 兼容服务）两条链路都验过：SSE 流式、引用卡片、JD JSON 解析与降级。

复跑浏览器验收：

```bash
# 先启动一个 headless Chrome
"C:\Program Files\Google\Chrome\Application\chrome.exe" --headless=new \
  --remote-debugging-port=9222 --user-data-dir="D:/shiyuan-site/.audit/profile" about:blank

npm run dev            # 另开一个终端
npm run audit          # 截图输出到 .audit/
```

也可以直接打开 <http://localhost:3100> 手点。

---

## 8. 数据口径与占位（重要）

- **简历数字以当前 `public/resume.pdf` 为准**：2,725 篇论文、2,567 篇（94.2%）有结构化数据、18,539 条事实、7,435 条测量数据、86.9% 证据可定位。不要和 10 月快照（11,389 条等）混用。
- 简历 PDF 里的「方案目标 / 预期效率」是目标值，不当作已实现结果；项目页只把实测数字写成结果。
- 公开的 `resume.pdf` 已剥离私人批注（原 PDF 中的高亮与便签是工作笔记）。替换简历后如果带批注，先清掉再上传。
- 项目页里的链路改进指标（28%→84%、3.0→9.5、零产出 27–33%→10%）是过程指标，页面已注明口径。
- 专利尚未授权，全站统一写「申请」，不展示未公开的技术细节。
- 荣誉墙 39 条来自获奖统计表，其中 20 条有证书图片；其余以文字 + 级别标识展示。
- 项目截图是**明确标注的占位**（`shot-placeholder`），不是伪造截图；导入真实截图后加 `src` 即可。
- AI Lab 的案例都来自真实做过的工具；状态字段如实写「内部使用 / 自用 / 已上线到团队门户」。
- 联系方式只放公开求职信息，不展示住址、证件等隐私。

---

## 9. 已知边界

- 没有登录、后台、评论、访问统计；内容更新走文件 + 重新部署。
- 聊天是单轮请求带最近 10 条消息，不做数据库持久化；刷新即清空。
- 检索是关键词 + IDF，不是向量库；知识库扩大后建议换 embedding。
- 荣誉导入脚本依赖 Python 与 openpyxl/Pillow；纯前端环境请直接改 JSON。
- 站点用 Anton + Space Grotesk 本地字体；中文回落到系统黑体（Windows 微软雅黑 / macOS 苹方）。
