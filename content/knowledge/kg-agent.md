---
id: kg-agent
title: 知识图谱怎么接进科研 Agent：工具、流程与边界
tags: Agent, 工具调用, kg_query, kg_scientific_query, kg_evidence, kg_context, 只读, 联调, 工作流, 边界, 放宽条件, Top 5
type: project
href: /works/knowledge-graph#agent
weight: 1.5
---
定位：把材料知识图谱放在科研 Agent 的「工具 + 证据」层。LLM 负责理解意图、组织语言；KG 负责给出带条件、带出处的测量事实；校验负责阻止模型越界。

工具：kg_query 做自然语言入口；kg_scientific_query 做类型化检索、比较、排序、聚合与可比性判断；kg_evidence 按 evidence_id 回原文证据；kg_context 补方法、机制、应用等上下文，但不能当数值证据。工具全部只读，不写图。

调用流程：识别与路由（普通问题不强制查图谱）→ 形成查询计划（材料、效应、指标、条件、操作）→ 调用只读工具 → LLM 只基于工具结果组织答案（保留数值、单位、条件、证据 ID、来源与版本）→ 校验与拒答。

输入输出：输入是自然语言问题或结构化查询计划；输出包括答案正文、工具事件（status / count / truncated / data_version）和证据卡；拒答状态区分 needs_clarification（条件含糊）、insufficient_evidence（无记录或条件不匹配）、transport_error / service failure（服务失败）。

联调证据（2026-10-28）：本地浏览器 → Vite 代理 → Gateway → KG CSV 服务跑通，页面显示工具事件、数值、证据、审核状态与版本，刷新后可以恢复。故障注入时停掉 KG，工具返回 transport_error，回答能区分连接失败与无匹配；但网页曾把业务失败标成 Completed。

答案验收没有通过：一次追问把「约 294 K」自作主张改成 292–296 K，随后又删掉温度约束；另一次把返回的 5/22 条说成「Top 5」，还把 5 条记录的状态推广到 22 条。结论：工具接入只是第一步，发布前必须做约束保真和引用校验。生产部署、登录、固定快照 30 题验收与领域专家金标仍未验证。

真实工具返回样例（2026-12-17，最新条件绑定快照 professional_paper_completion_20261217_condition_bound）：调用 kg_scientific_query，参数为材料 NiTi、指标 adiabatic temperature change、效应 elastocaloric effect、operation search、limit 3。返回 status=ok、count=3 / total_count=28、truncated=true；首条为 17 K，应力 650 MPa，review_status=auto_verified，DOI arxiv:1506.01677v1，evidence_id llm_evidence_a0b9e46c9092，证据句为“Thus, in NiTi it was obtained that ∆T = 17 K under the tensile stress of σ ≈650 MPa [1]”。truncated=true 只表示当前页取前 3 条，不是全库排名；该快照可信测量 2,957 条，与顶部 11-10 构建总量口径不同。
