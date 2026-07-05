import { NextRequest, NextResponse } from "next/server";
import Anthropic from "@anthropic-ai/sdk";
import { SERVEON_SYSTEM_PROMPT, buildUserMessage } from "@/lib/prompts";
import { GenerateRequestBody, GeneratedContent } from "@/lib/types";

function stripCodeFence(text: string): string {
  const trimmed = text.trim();
  const fenced = trimmed.match(/^```(?:json)?\s*([\s\S]*?)\s*```$/i);
  return fenced ? fenced[1].trim() : trimmed;
}

async function callClaude(client: Anthropic, model: string, body: GenerateRequestBody) {
  const message = await client.messages.create({
    model,
    max_tokens: 4096,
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

  try {
    const result = await callClaude(client, model, body);
    return NextResponse.json(result, { status: 200 });
  } catch (firstError) {
    try {
      const result = await callClaude(client, model, body);
      return NextResponse.json(result, { status: 200 });
    } catch (secondError) {
      console.error("generate 실패 (1차):", firstError);
      console.error("generate 실패 (2차):", secondError);
      return NextResponse.json(
        { error: "AI 콘텐츠 생성에 실패했습니다. 잠시 후 다시 시도해주세요." },
        { status: 502 }
      );
    }
  }
}
