# content/ 数据约定

页面代码只读这里，不写死个人信息。改内容 → 重新构建即可。

| 文件 | 控制什么 |
|---|---|
| `site.json` | 姓名、定位、状态、联系方式、导航、简历 PDF、跑马灯 |
| `about.json` | 关于页：介绍、教育、时间线、特点、优势、照片、Now |
| `projects.json` | 两个核心案例：背景、决策、链路、图表数据、成果、边界、截图位 |
| `lab.json` | AI LAB 四个维度、16 件作品、10 个自研 Skill、3 条工作流 |
| `honors.json` | 荣誉墙（由 `scripts/import_honors.py` 生成；可直接改） |
| `knowledge/*.md` | ASK ME 的知识库片段 |

## 新增一条知识

```md
---
id: unique-id            # 唯一
title: 这条资料讲什么
tags: 关键词1, 关键词2   # 检索会加权
type: project            # project / profile / lab / honor / faq / contact
href: /works/xxx         # 回答引用卡片点击后去哪
weight: 1.2              # 1 是默认；越重要越高
---
一段 100–400 字的客观事实。数字要和简历一致。
```

然后 `npm run build:knowledge`。

## 新增一个 AI Lab 案例

在 `content/lab.json` 的 `cases` 里加：

```json
{
  "id": "unique-id",
  "no": "12",
  "category": "efficiency",
  "title": "标题",
  "year": "2026",
  "oneLine": "一句话说清它解决什么",
  "problem": "真实麻烦",
  "aiRole": "AI 做了什么",
  "myRole": "我做了什么判断",
  "result": "结果 / 是否真的在用",
  "tools": ["Claude Code"],
  "tags": ["标签"],
  "status": "自用"
}
```

`category` 取 `research / teaching / product / efficiency`。

## 新增项目截图

1. 图片放到 `public/images/works/`；
2. 在 `projects.json` 对应 `gallery` 项里加 `"src": "/images/works/xxx.png"`。

占位块会自动消失。截图请用真实界面，不要用生成图冒充。

## 数字口径

- 简历与项目页共用 2026-11-10 快照：2,725 / 94.2% / 18,539 / 7,435 / 86.9%。
- 过程指标（覆盖率、篇均事实）单独标注来源，不与总量快照混用。
- 专利只写「申请」，不写授权，不公开未申请的技术细节。
