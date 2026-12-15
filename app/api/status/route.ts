import { llmStatus } from "@/lib/llm";
import { knowledge } from "@/lib/content";

export const dynamic = "force-dynamic";

export function GET() {
  return Response.json({
    ...llmStatus(),
    knowledgeChunks: knowledge.length,
  });
}
