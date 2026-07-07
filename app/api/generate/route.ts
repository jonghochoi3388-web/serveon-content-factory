import { NextRequest, NextResponse } from "next/server";
import Anthropic from "@anthropic-ai/sdk";
import { SERVEON_SYSTEM_PROMPT, buildUserMessage } from "@/lib/prompts";
import { GenerateRequestBody, GeneratedContent } from "@/lib/types";

// Vercel 서버리스 함수 실행 시간을 늘려 6종 콘텐츠 생성 중 타임아웃을 방지
export const maxDuration = 60;

function stripCodeFence(text: string): string {
  const trimmed = text.trim();
  const fenced = trimmed.match(/^```(?:json)?\s*([\s\S]*?)\s*```$/i);
  return fenced ? fenced[1].trim() : trimmed;
}

async function callClaude(client: Anthropic, model: string, body: GenerateRequestBody) {
  const message = await client.messages.create({
    model,
    // 한글 6종 콘텐츠(인스타 8장 등)를 잘림 없이 담기 위해 넉넉히 확보
    max_tokens: 8192,
    // 구조화된 JSON 생성 작업이라 사고(thinking)는 불필요.
    // Sonnet 5는 미지정 시 적응형 사고가 켜져 응답이 느려지고 출력 예산을 잠식하므로 명시적으로 끈다.
    thinking: { type: "disabled" },
    system: SERVEON_SYSTEM_PROMPT,
    messages: [
      {
        role: "user",
        content: buildUserMessage(body),
      },
    ],
  });

  const textBlock = message.content.find((block) => block.type === "text");
  if (!textBlock || textBlock.type !== "text") {
    throw new Error("AI 응답에서 텍스트를 찾을 수 없습니다.");
  }

  const cleaned = stripCodeFence(textBlock.text);
  return JSON.parse(cleaned) as GeneratedContent;
}

function isOverloaded(err: unknown): boolean {
  // Anthropic 일시 과부하(429/529) 또는 5xx 계열
  const status = (err as { status?: number })?.status;
  return status === 429 || status === 529 || (typeof status === "number" && status >= 500);
}

const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));

export async function POST(request: NextRequest) {
  const apiKey = process.env.ANTHROPIC_API_KEY;
  if (!apiKey) {
    return NextResponse.json(
      { error: "서버에 ANTHROPIC_API_KEY가 설정되지 않았습니다. .env.local을 확인해주세요." },
      { status: 500 }
    );
  }

  let body: GenerateRequestBody;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "요청 본문을 읽을 수 없습니다." }, { status: 400 });
  }

  if (!body.sourceText || !body.sourceText.trim()) {
    return NextResponse.json({ error: "원본 텍스트 또는 주제를 입력해주세요." }, { status: 400 });
  }

  const client = new Anthropic({ apiKey });
  const model = process.env.ANTHROPIC_MODEL || "claude-sonnet-5";

  // 최대 3회 시도 (JSON 파싱 실패나 일시 과부하 대비), 과부하 시 짧은 백오프
  let lastError: unknown;
  for (let attempt = 0; attempt < 3; attempt++) {
    try {
      const result = await callClaude(client, model, body);
      return NextResponse.json(result, { status: 200 });
    } catch (err) {
      lastError = err;
      console.error(`generate 실패 (${attempt + 1}차):`, err);
      if (attempt < 2) {
        // 과부하면 점점 더 길게 대기, 그 외(파싱 실패 등)는 짧게 재시도
        await sleep(isOverloaded(err) ? 1500 * (attempt + 1) : 400);
      }
    }
  }

  if (isOverloaded(lastError)) {
    return NextResponse.json(
      { error: "지금 AI 서버가 혼잡합니다. 20~30초 후 다시 시도해주세요. (급하면 '샘플 불러오기'로 진행하실 수 있습니다.)" },
      { status: 503 }
    );
  }
  return NextResponse.json(
    { error: "AI 콘텐츠 생성에 실패했습니다. 잠시 후 다시 시도해주세요." },
    { status: 502 }
  );
}
