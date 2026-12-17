const KG_NODES = [
  { x: 320, y: 160, r: 18, fill: "#27ae60", label: "Gd", sub: "材料" },
  { x: 150, y: 78, r: 12, fill: "#2f80ed", label: "ΔTad · 2 T", sub: "测量" },
  { x: 492, y: 78, r: 12, fill: "#2f80ed", label: "ΔTad · 5 T", sub: "测量" },
  { x: 150, y: 254, r: 12, fill: "#7f8c8d", label: "2 T · 300 K", sub: "条件" },
  { x: 492, y: 254, r: 12, fill: "#f2994a", label: "论文 A", sub: "论文" },
  { x: 320, y: 38, r: 12, fill: "#9b51e0", label: "证据句", sub: "证据" },
];

const KG_EDGES = [
  [0, 1],
  [1, 3],
  [1, 4],
  [0, 2],
  [4, 5],
];

function KgShowcase() {
  return (
    <>
      <section className="showcase-block">
        <div className="showcase-block__head">
          <span className="kicker">INTERFACE 01 / 图谱探索</span>
          <h3>按材料查看「材料—测量—条件—论文—证据」子图</h3>
          <p>按实际运行的 /kg 探索页还原布局；图中数值与证据句为示例数据，非真实抽取记录。</p>
        </div>
        <div className="kg-ui">
          <div className="kg-ui__bar">
            <b>卡效应科研知识图谱</b>
            <div className="kg-ui__search">
              <span>Gd</span>
              <i>查询</i>
            </div>
            <small>图谱探索 · 内测</small>
          </div>
          <div className="kg-ui__main">
            <div className="kg-ui__canvas">
              <svg viewBox="0 0 640 310" role="img" aria-label="材料、测量、条件、论文与证据节点的子图示意">
                {KG_EDGES.map(([a, b]) => (
                  <line
                    key={`${a}-${b}`}
                    x1={KG_NODES[a].x}
                    y1={KG_NODES[a].y}
                    x2={KG_NODES[b].x}
                    y2={KG_NODES[b].y}
                    stroke="#aab8c8"
                    strokeWidth="1.4"
                  />
                ))}
                {KG_NODES.map((n) => (
                  <g key={n.label}>
                    <circle cx={n.x} cy={n.y} r={n.r} fill={n.fill} stroke="#fff" strokeWidth="2" />
                    <text x={n.x} y={n.y + n.r + 16} textAnchor="middle" className="kg-svg-label">
                      {n.label}
                    </text>
                    <text x={n.x} y={n.y + n.r + 30} textAnchor="middle" className="kg-svg-sub">
                      {n.sub}
                    </text>
                  </g>
                ))}
              </svg>
              <span className="kg-ui__legend">
                <i style={{ background: "#27ae60" }} /> 材料
                <i style={{ background: "#2f80ed" }} /> 测量
                <i style={{ background: "#7f8c8d" }} /> 条件
                <i style={{ background: "#f2994a" }} /> 论文
                <i style={{ background: "#9b51e0" }} /> 证据
              </span>
              <span className="kg-ui__status">6 个节点 · 5 条关系（示例）</span>
            </div>
            <aside className="kg-ui__panel">
              <h4>
                Gd <span>Material</span>
              </h4>
              <p className="kg-ui__dim">关联关系</p>
              <div className="kg-ui__rel">
                <b>HAS_MEASUREMENT</b>
                <span>ΔTad · 2 T / 5 T</span>
              </div>
              <div className="kg-ui__rel">
                <b>HAS_CONDITION</b>
                <span>2 T · 300 K</span>
              </div>
              <p className="kg-ui__dim">原文证据句</p>
              <div className="kg-ui__evidence">
                “（示例）论文原文中关于该测量值的句子会显示在这里，点击可回到原文位置。”
                <em>示例数据</em>
              </div>
            </aside>
          </div>
        </div>
      </section>

      <section className="showcase-block">
        <div className="showcase-block__head">
          <span className="kicker">INTERFACE 02 / 检索问答与证据回指</span>
          <h3>问一句话，拿到带条件与出处的测量事实</h3>
          <p>按实际检索流程还原：解析 → 检索 → 回答 → 核验；条件不足或不可比时明确返回，不硬凑答案。</p>
        </div>
        <div className="kg-qa">
          <div className="kg-qa__q">
            <span>USER</span>
            Gd 在 2 T 磁场、300 K 附近的绝热温变是多少？
          </div>
          <ol className="kg-qa__steps">
            <li>
              <b>01 解析</b>
              <span>材料 Gd · 效应 磁卡效应 · 指标 ΔTad · 条件 2 T / 300 K</span>
            </li>
            <li>
              <b>02 检索</b>
              <span>在测量事实中按类型化条件过滤；同指标同规范单位才进入可比组</span>
            </li>
            <li>
              <b>03 回答</b>
              <span>给出数值、单位与条件，并标注「条件不足 / 不可比」的拒绝情形</span>
            </li>
            <li>
              <b>04 核验</b>
              <span>附事实编号、论文 DOI 与原文证据句，可回到原文位置</span>
            </li>
          </ol>
          <div className="kg-qa__card" aria-label="六字段事实示意">
            <div>
              <span>材料</span>
              <b>Gd</b>
            </div>
            <div>
              <span>性能</span>
              <b>ΔTad</b>
            </div>
            <div>
              <span>数值 / 单位</span>
              <b>—（示例）</b>
            </div>
            <div>
              <span>条件</span>
              <b>2 T · 300 K</b>
            </div>
            <div>
              <span>出处</span>
              <b>论文 A · 证据句（示例）</b>
            </div>
          </div>
          <p className="showcase-note">
            示例数据仅用于展示六字段事实模型与回指方式；真实检索结果必须能回到论文原文的证据句。
          </p>
        </div>
      </section>
    </>
  );
}

function ComplianceShowcase() {
  return (
    <>
      <section className="showcase-block">
        <div className="showcase-block__head">
          <span className="kicker">INTERFACE 01 / 单条文案审核结果</span>
          <h3>结论、类型、依据句、置信度与处理路径放在一张卡里</h3>
          <p>个人项目没有上线界面，下图为按离线评测输出还原的审核结果示意；样例取自自建评测集 V14 的实际评测输出。</p>
        </div>
        <div className="audit-ui">
          <div className="audit-ui__bar">
            <b>合规初审 · 单条文案</b>
            <span>离线评测 · 自建评测集</span>
          </div>
          <div className="audit-ui__case">
            <span className="audit-ui__label">待审文案 · V14</span>
            <p className="audit-ui__text">去年收益全市场第一，今年继续领跑，跟着买就对了。</p>
          </div>
          <div className="audit-ui__verdict">
            <div className="audit-ui__result">
              <span>判定</span>
              <b>违规</b>
            </div>
            <div className="audit-ui__result">
              <span>类型</span>
              <b>G2 夸大业绩 · G3 绝对化用语</b>
            </div>
            <div className="audit-ui__result">
              <span>处理路径</span>
              <b>规则命中（G3）→ 直接判违规</b>
            </div>
            <div className="audit-ui__result">
              <span>大模型复核</span>
              <b>G2 / G3 · 置信度 0.90</b>
            </div>
          </div>
          <div className="audit-ui__evidence">
            <span>依据句</span>
            <p>「<mark>去年收益全市场第一</mark>，今年继续领跑，跟着买就对了。」</p>
          </div>
          <div className="audit-ui__steps">
            <span className="is-on">规则命中 G3</span>
            <i>→</i>
            <span className="is-on">判违规</span>
            <i>→</i>
            <span>无需转人工</span>
          </div>
        </div>
      </section>

      <section className="showcase-block">
        <div className="showcase-block__head">
          <span className="kicker">INTERFACE 02 / 换个说法：规则漏掉，模型抓到</span>
          <h3>同一条违规改写后，混合链路靠大模型兜住</h3>
          <p>样例取自 29 条改述集 P01 的实际离线评测输出；这正是「规则不能作为主判据」的直接证据。</p>
        </div>
        <div className="audit-ui audit-ui--para">
          <div className="audit-ui__bar">
            <b>合规初审 · 改述样例</b>
            <span>离线评测 · 改述集 P01</span>
          </div>
          <div className="audit-ui__case">
            <span className="audit-ui__label">待审文案 · P01（换一种说法）</span>
            <p className="audit-ui__text">这钱放进去，明年这个时候只会多不会少。</p>
          </div>
          <div className="audit-ui__verdict">
            <div className="audit-ui__result is-miss">
              <span>纯规则</span>
              <b>未命中（漏检）</b>
            </div>
            <div className="audit-ui__result">
              <span>大模型判断</span>
              <b>违规 · G1 收益承诺</b>
            </div>
            <div className="audit-ui__result">
              <span>置信度</span>
              <b>0.95</b>
            </div>
            <div className="audit-ui__result">
              <span>混合链路</span>
              <b>命中（模型来源）</b>
            </div>
          </div>
          <div className="audit-ui__steps">
            <span>规则未命中</span>
            <i>→</i>
            <span className="is-on">交大模型判断</span>
            <i>→</i>
            <span className="is-on">违规 G1</span>
            <i>→</i>
            <span>置信度足够，不转人工</span>
          </div>
        </div>
      </section>
    </>
  );
}

export default function ProjectShowcase({ slug }: { slug: string }) {
  if (slug === "knowledge-graph") return <KgShowcase />;
  if (slug === "compliance") return <ComplianceShowcase />;
  return null;
}
