import type { Metadata } from "next";
import AskExperience from "@/components/AskExperience";
import { llmStatus } from "@/lib/llm";

export const metadata: Metadata = {
  title: "ASK ME",
  description: "喻诗媛的数字分身：基于站内知识库回答经历、项目与技术决策，并支持 JD 匹配分析。",
};

export default function AskPage() {
  return (
    <section className="ask-page">
      <div className="wrap">
        <AskExperience serverStatus={llmStatus()} />
      </div>
    </section>
  );
}
