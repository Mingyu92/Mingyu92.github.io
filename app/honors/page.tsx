import type { Metadata } from "next";
import HonorsWall from "@/components/HonorsWall";
import { honors } from "@/lib/content";

export const metadata: Metadata = {
  title: "荣誉展厅",
  description: "代表性荣誉（ICPC 金牌、CCPC 银奖、学院推免第一）、学术与综合荣誉（IEEE IoT-J 一作、专利、奖学金）、完整荣誉档案：39 条获奖与成果记录。",
};

export default function HonorsPage() {
  const records = honors.records;
  const count = (cat: string) => records.filter((r) => r.category === cat).length;
  const withImages = records.filter((r) => r.images.length > 0).length;

  return (
    <>
      <section className="honors-hero">
        <div className="wrap">
          <span className="kicker">HONORS / 荣誉展厅</span>
          <h1 style={{ marginTop: 20 }}>
            HONORS<span>.</span>
          </h1>
          <div className="honors-hero__meta">
            <div>
              <b>{records.length}</b>
              <span>条记录</span>
            </div>
            <div>
              <b>{count("competition")}</b>
              <span>项竞赛</span>
            </div>
            <div>
              <b>{count("scholarship")}</b>
              <span>项奖学金 / 荣誉</span>
            </div>
            <div>
              <b>{count("research")}</b>
              <span>项学术成果</span>
            </div>
            <div>
              <b>{withImages}</b>
              <span>张证书已导入</span>
            </div>
          </div>
        </div>
      </section>

      <div className="wrap">
        <HonorsWall
          records={records}
          rankings={honors.rankings}
          representativeIds={honors.representative}
        />
        <p className="honors-note">
          数据来源：{honors.source}，导入于 {honors.generated}。2026-12-15 / 12-17 逐张核对 20 张证书原文，已校正奖项名称、日期与级别，并对身份证号做打码处理；
          科研成果与竞赛奖项分开统计；专利尚未授权，统一表述为「申请」；无证书图片的记录保留文字记录，以证书原文为准。
        </p>
      </div>
    </>
  );
}
