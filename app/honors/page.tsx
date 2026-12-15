import type { Metadata } from "next";
import HonorsWall from "@/components/HonorsWall";
import { honors } from "@/lib/content";

export const metadata: Metadata = {
  title: "荣誉展厅",
  description: "ICPC 金牌、CCPC 银牌、IEEE IoT-J 一作、专利与奖学金：39 条获奖与成果记录。",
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
              <span>项科研产出</span>
            </div>
            <div>
              <b>{withImages}</b>
              <span>张证书已导入</span>
            </div>
          </div>
        </div>
      </section>

      <div className="wrap">
        <HonorsWall records={records} />
        <p className="honors-note">
          数据来源：个人获奖统计表（{honors.source}，导入于 {honors.generated}）。按竞赛 / 科研 / 奖学金 / 证书筛选；
          点开任意一条可查看证书图片。专利尚未授权，统一表述为「申请」；简历与网站不写未经确认的年份与登记号。
        </p>
      </div>
    </>
  );
}
