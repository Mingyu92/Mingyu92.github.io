import { RankBars } from "@/components/CaseCharts";

export function AtAGlance({ data, scopeNote }: { data: any; scopeNote?: string }) {
  if (!data) return null;
  const cells = [
    { tag: "PROBLEM / 问题", text: data.problem },
    { tag: "BUILT / 我做了什么", text: data.built },
    { tag: "RESULT / 结果", text: data.result },
  ];
  return (
    <div className="glance-wrap">
      <div className="case-glance">
        {cells.map((c) => (
          <article key={c.tag}>
            <span>{c.tag}</span>
            <p>{c.text}</p>
          </article>
        ))}
      </div>
      {data.role ? (
        <div className="case-glance__role">
          <b>我的角色</b>
          <span>{data.role}</span>
        </div>
      ) : null}
      {scopeNote ? (
        <p className="case-scope-note">
          <b>真实性说明</b>
          {scopeNote}
        </p>
      ) : null}
    </div>
  );
}

export function DemandEvidence({ data }: { data: any }) {
  if (!data) return null;
  return (
    <div className="case-subblock">
      <h3 className="case-subhead">{data.title}</h3>
      <p className="case-fineprint">{data.note}</p>
      <div className="evidence-grid">
        {data.items.map((it: any) => (
          <article className="evidence-card" key={it.label}>
            <div className="evidence-card__top">
              <b>{it.label}</b>
              <span className={`evidence-status ${it.status === "待补" ? "is-gap" : ""}`}>{it.status}</span>
            </div>
            <p>{it.finding}</p>
            <small>{it.source}</small>
          </article>
        ))}
      </div>
    </div>
  );
}

export function LandscapeTable({ data }: { data: any }) {
  if (!data) return null;
  return (
    <div>
      <p className="case-fineprint" style={{ marginBottom: 14 }}>
        {data.note}
      </p>
      <div className="table-scroll">
        <table className="data-table landscape-table">
          <thead>
            <tr>
              <th>系统 / 做法</th>
              <th>它擅长什么</th>
              <th>边界（与本项目相关）</th>
              <th>与本项目的关系</th>
            </tr>
          </thead>
          <tbody>
            {data.rows.map((r: any) => (
              <tr key={r.name}>
                <td>
                  <b>{r.name}</b>
                  <em>{r.type}</em>
                </td>
                <td>{r.what}</td>
                <td>{r.limit}</td>
                <td>{r.relation}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="takeaway-box">
        <span className="tag tag--yellow">POSITIONING</span>
        <p>{data.takeaway}</p>
      </div>
    </div>
  );
}

export function ScenarioBoard({ data }: { data: any }) {
  if (!data) return null;
  return (
    <div className="scenario">
      <p className="case-fineprint">{data.note}</p>
      <blockquote className="scenario__question">
        <span>USER / 研究者的真实说法（场景示意）</span>
        <b>{data.question}</b>
      </blockquote>
      <div className="scenario__criteria">
        {data.criteria.map((c: any) => (
          <article key={c.label}>
            <span>{c.label}</span>
            <p>{c.value}</p>
          </article>
        ))}
      </div>
      <ol className="scenario__steps">
        {data.steps.map((s: any) => (
          <li key={s.step}>
            <span>{s.step}</span>
            <div>
              <b>{s.title}</b>
              <p>{s.text}</p>
            </div>
          </li>
        ))}
      </ol>
      <h4 className="case-minorhead">{data.sampleTitle}</h4>
      <div className="table-scroll">
        <table className="data-table">
          <thead>
            <tr>
              <th>库内记录形态</th>
              <th>指标</th>
              <th>数值</th>
              <th>条件 / 语境</th>
              <th>为什么不能直接排名</th>
            </tr>
          </thead>
          <tbody>
            {data.samples.map((s: any) => (
              <tr key={s.fact}>
                <td>
                  <b>{s.fact}</b>
                </td>
                <td>{s.metric}</td>
                <td className="mono-cell">{s.value}</td>
                <td>{s.condition}</td>
                <td>{s.note}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="boundary-inline">→ {data.boundary}</p>
    </div>
  );
}

export function AgentDesign({ data }: { data: any }) {
  if (!data) return null;
  return (
    <div className="agent-design">
      <p className="agent-lead">{data.lead}</p>
      {data.statusLine ? <p className="agent-status">{data.statusLine}</p> : null}
      <p className="case-fineprint">
        补充整理说明：本节基于 2026-10 代码、报告与本地联调复盘整理，不是事前设计文档；工具接口来自课题组只读工具注册表。
      </p>

      <h3 className="case-subhead">工具能力：Agent 真正需要的 4 类调用</h3>
      <div className="table-scroll">
        <table className="data-table agent-tools">
          <thead>
            <tr>
              <th>工具</th>
              <th>负责什么</th>
              <th>输入</th>
              <th>输出</th>
              <th>使用边界</th>
            </tr>
          </thead>
          <tbody>
            {data.tools.map((t: any) => (
              <tr key={t.name}>
                <td>
                  <code>{t.name}</code>
                  <em>{t.role}</em>
                </td>
                <td>{t.what ?? t.role}</td>
                <td>{t.input}</td>
                <td>{t.output}</td>
                <td>{t.boundary}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="case-fineprint">
        工具注册表还提供 kg_measurements / kg_top_materials 等只读入口；上面的 4 类覆盖实际联调中观察到的调用形态。所有工具只读，不写图。
      </p>

      {data.liveSample ? (
        <div className="live-sample">
          <div className="live-sample__head">
            <span className="tag tag--yellow">LIVE API</span>
            <h4>{data.liveSample.title}</h4>
          </div>
          <p className="case-fineprint">{data.liveSample.note}</p>
          <code className="live-sample__req">{data.liveSample.request}</code>
          <div className="live-sample__meta">
            {data.liveSample.meta.map((m: any) => (
              <span key={m.k}><b>{m.k}</b>{m.v}</span>
            ))}
          </div>
          <dl className="live-sample__row">
            <div><dt>material / effect</dt><dd>{data.liveSample.row.material} · {data.liveSample.row.effect}</dd></div>
            <div><dt>metric / value</dt><dd>{data.liveSample.row.metric} = <b>{data.liveSample.row.value}</b></dd></div>
            <div><dt>condition</dt><dd>{data.liveSample.row.condition}</dd></div>
            <div><dt>review / doi</dt><dd>{data.liveSample.row.review} · {data.liveSample.row.doi}</dd></div>
            <div className="live-sample__evidence">
              <dt>evidence</dt>
              <dd>“{data.liveSample.row.evidence}”<em>{data.liveSample.row.evidence_id}</em></dd>
            </div>
          </dl>
        </div>
      ) : null}

      <h3 className="case-subhead">调用流程：从问题到受约束的回答</h3>
      <div className="flow agent-flow">
        {data.flow.map((s: any) => (
          <div className="flow-step" key={s.no}>
            <span className="flow-step__no">STEP {s.no}</span>
            <h4>{s.title}</h4>
            <p>{s.text}</p>
          </div>
        ))}
      </div>

      <div className="io-grid">
        <article className="io-card io-card--in">
          <span>INPUT / 输入</span>
          <ul>
            {data.io.input.map((x: string) => (
              <li key={x}>{x}</li>
            ))}
          </ul>
        </article>
        <article className="io-card io-card--out">
          <span>OUTPUT / 输出</span>
          <ul>
            {data.io.output.map((x: string) => (
              <li key={x}>{x}</li>
            ))}
          </ul>
        </article>
        <article className="io-card io-card--stop">
          <span>REFUSAL / 拒答与状态</span>
          <ul>
            {data.io.refusal.map((x: string) => (
              <li key={x}>{x}</li>
            ))}
          </ul>
        </article>
      </div>

      <h3 className="case-subhead">使用边界：哪些事不该让 Agent 做</h3>
      <div className="boundary-grid">
        {data.boundaries.map((b: any, i: number) => (
          <article className="boundary-card" key={b.title}>
            <span>0{i + 1}</span>
            <h4>{b.title}</h4>
            <p>{b.text}</p>
          </article>
        ))}
      </div>

      <h3 className="case-subhead">{data.verifiedTitle}</h3>
      <div className="verified-grid">
        {data.verified.map((v: any) => (
          <article className="verified-card" key={v.label}>
            <div>
              <span>{v.label}</span>
              <b>{v.value}</b>
            </div>
            <p>{v.text}</p>
          </article>
        ))}
      </div>
      <p className="case-fineprint">
        仍未验证：生产部署与登录、固定快照 30 题验收、领域专家金标。本地联调只能证明链路跑通，不等于生产可用或答案已验收。
      </p>
    </div>
  );
}

export function EvalStrategy({ data }: { data: any }) {
  if (!data) return null;
  return (
    <div className="eval-strategy">
      <p className="case-fineprint">{data.note}</p>

      {data.retrieval ? (
        <>
          <h3 className="case-subhead">{data.retrieval.title}</h3>
          <p className="case-fineprint">{data.retrieval.note}</p>
          <div className="retrieval-grid">
            {data.retrieval.items.map((r: any, i: number) => (
              <article className="retrieval-card" key={r.change}>
                <span>0{i + 1}</span>
                <h4>{r.change}</h4>
                <dl>
                  <div>
                    <dt>改前</dt>
                    <dd>{r.before}</dd>
                  </div>
                  <div>
                    <dt>改后</dt>
                    <dd>{r.after}</dd>
                  </div>
                  <div>
                    <dt>为什么</dt>
                    <dd>{r.why}</dd>
                  </div>
                </dl>
              </article>
            ))}
          </div>
          <p className="boundary-inline">→ {data.retrieval.result}</p>
        </>
      ) : null}

      <h3 className="case-subhead">四把尺子：每把只回答自己的问题</h3>
      <div className="table-scroll">
        <table className="data-table metric-ruler">
          <thead>
            <tr>
              <th>尺子</th>
              <th>数字</th>
              <th>测的是什么 / 题集</th>
              <th>不能说明什么</th>
            </tr>
          </thead>
          <tbody>
            {data.metrics.map((m: any) => (
              <tr key={m.name}>
                <td>
                  <b>{m.name}</b>
                </td>
                <td className="mono-cell">
                  <b>{m.value}</b>
                </td>
                <td>{m.scope}</td>
                <td>{m.meaning}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="charts-grid" style={{ marginTop: 24 }}>
        <RankBars
          title={data.compare.title}
          items={data.compare.items}
          note={data.compare.note}
          tag="公平对照"
        />
        <RankBars
          title={data.ablation.title}
          items={data.ablation.items}
          note={data.ablation.note}
          tag="消融"
        />
      </div>

      <h3 className="case-subhead">Bad Case 归因：指标掉在哪，就改哪一层</h3>
      <div className="badcase-grid">
        {data.badcases.map((b: any) => (
          <article className="badcase-card" key={b.title}>
            <span className="tag tag--orange">{b.tag}</span>
            <h4>{b.title}</h4>
            <dl>
              <div>
                <dt>看到了什么</dt>
                <dd>{b.observed}</dd>
              </div>
              <div>
                <dt>根因</dt>
                <dd>{b.rootCause}</dd>
              </div>
              <div>
                <dt>改了什么 · 效果</dt>
                <dd>{b.fix}</dd>
              </div>
              <div>
                <dt>边界</dt>
                <dd>{b.boundary}</dd>
              </div>
            </dl>
          </article>
        ))}
      </div>

      <h3 className="case-subhead">{data.cost.title}</h3>
      <p className="case-fineprint">{data.cost.note}</p>
      <div className="cost-grid">
        {data.cost.items.map((c: any) => (
          <article className="cost-card" key={c.label}>
            <b>{c.value}</b>
            <span>{c.label}</span>
            <p>{c.note}</p>
          </article>
        ))}
      </div>
    </div>
  );
}

export function BackgroundBlock({ data }: { data: any }) {
  if (!data) return null;
  return (
    <div className="case-subblock">
      <p className="case-source-note">{data.note}</p>
      <div className="process-strip">
        {data.steps.map((s: any, i: number) => (
          <div className="process-step" key={s.name}>
            <span>0{i + 1}</span>
            <b>{s.name}</b>
            <p>{s.text}</p>
          </div>
        ))}
      </div>
      <ul className="pain-grid">
        {data.pains.map((p: string) => (
          <li key={p}>{p}</li>
        ))}
      </ul>
    </div>
  );
}

export function ComplianceLayers({ data }: { data: any }) {
  if (!data) return null;
  return (
    <div>
      <p className="case-fineprint" style={{ marginBottom: 16 }}>
        {data.note}
      </p>
      <div className="layer-stack">
        {data.layers.map((l: any) => (
          <article className="layer-card" key={l.level}>
            <div className="layer-card__id">
              <span>{l.level}</span>
              <b>{l.name}</b>
            </div>
            <dl>
              <div>
                <dt>依据</dt>
                <dd>{l.sources}</dd>
              </div>
              <div>
                <dt>落到哪几类</dt>
                <dd>{l.mapped}</dd>
              </div>
              <div>
                <dt>作用</dt>
                <dd>{l.role}</dd>
              </div>
            </dl>
          </article>
        ))}
      </div>
      <p className="boundary-inline">→ {data.caveat}</p>
    </div>
  );
}

export function Lifecycle({ data }: { data: any }) {
  if (!data) return null;
  return (
    <div>
      <p className="case-fineprint">{data.note}</p>
      <div className="lifecycle-grid">
        {data.modes.map((m: any) => (
          <article className="lifecycle-card" key={m.tag}>
            <div className="lifecycle-card__top">
              <span className="lifecycle-tag">{m.tag}</span>
              <em>{m.status}</em>
            </div>
            <h4>{m.name}</h4>
            <dl>
              <div>
                <dt>谁用</dt>
                <dd>{m.who}</dd>
              </div>
              <div>
                <dt>怎么做</dt>
                <dd>{m.how}</dd>
              </div>
              <div>
                <dt>产出</dt>
                <dd>{m.output}</dd>
              </div>
            </dl>
          </article>
        ))}
      </div>
      <h3 className="case-subhead">{data.flowTitle}</h3>
      <div className="flow">
        {data.flow.map((s: any) => (
          <div className="flow-step" key={s.no}>
            <span className="flow-step__no">STEP {s.no}</span>
            <h4>{s.title}</h4>
            <p>{s.text}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export function StrategyBoard({ data }: { data: any }) {
  if (!data) return null;
  return (
    <div>
      <p className="case-fineprint">{data.note}</p>
      <div className="table-scroll">
        <table className="data-table strategy-table">
          <thead>
            <tr>
              <th>风险级别</th>
              <th>对应类型</th>
              <th>判断信号</th>
              <th>主引擎</th>
              <th>处置</th>
            </tr>
          </thead>
          <tbody>
            {data.rows.map((r: any) => (
              <tr key={r.risk}>
                <td>
                  <b>{r.risk}</b>
                </td>
                <td>{r.types}</td>
                <td>{r.signal}</td>
                <td>{r.engine}</td>
                <td>{r.handling}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="exception-grid">
        {data.exceptions.map((e: any) => (
          <article className="exception-card" key={e.title}>
            <span>{e.tag}</span>
            <h4>{e.title}</h4>
            <p>{e.text}</p>
          </article>
        ))}
      </div>
    </div>
  );
}
