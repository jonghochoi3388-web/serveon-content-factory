"use client";

import { useEffect, useState } from "react";
import Header from "@/components/Header";
import InputPanel from "@/components/InputPanel";
import ResultTabs from "@/components/ResultTabs";
import SafetyPanel from "@/components/SafetyPanel";
import CtaPanel from "@/components/CtaPanel";
import ContentBoard from "@/components/ContentBoard";
import ErrorBanner from "@/components/ErrorBanner";
import { Category, ContentItem, ContentStatus, DemoSample, DemoSamplesFile, GeneratedContent, Persona } from "@/lib/types";
import { addItem, loadItems, updateItemStatus } from "@/lib/storage";

export default function Home() {
  const [sourceType, setSourceType] = useState<"blog" | "topic">("blog");
  const [sourceText, setSourceText] = useState("");
  const [category, setCategory] = useState<Category>("병원동행_사례");
  const [persona, setPersona] = useState<Persona>("직장인_자녀");

  const [content, setContent] = useState<GeneratedContent | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const [items, setItems] = useState<ContentItem[]>([]);
  const [samples, setSamples] = useState<DemoSample[]>([]);

  useEffect(() => {
    // localStorage is unavailable during SSR; reading it here (post-hydration) avoids a hydration mismatch.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setItems(loadItems());
    fetch("/demo_samples.json")
      .then((res) => res.json())
      .then((data: DemoSamplesFile) => setSamples(data.samples))
      .catch(() => setSamples([]));
  }, []);

  const handleGenerate = async () => {
    setIsGenerating(true);
    setError(null);
    const timeoutController = new AbortController();
    const timeoutId = setTimeout(() => timeoutController.abort(), 30000);
    try {
      const res = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ sourceType, sourceText, category, persona }),
        signal: timeoutController.signal,
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || "콘텐츠 생성에 실패했습니다.");
      }
      const generated = data as GeneratedContent;
      setContent(generated);
      const newItem: ContentItem = {
        id: crypto.randomUUID(),
        createdAt: new Date().toISOString(),
        sourceType,
        sourceText,
        category,
        persona,
        output: generated,
        status: "초안",
      };
      setItems(addItem(newItem));
    } catch (err) {
      if (err instanceof DOMException && err.name === "AbortError") {
        setError("응답 시간이 너무 오래 걸립니다. 네트워크 상태를 확인하거나 샘플 불러오기를 이용해주세요.");
      } else {
        setError(err instanceof Error ? err.message : "알 수 없는 오류가 발생했습니다. 네트워크 연결을 확인해주세요.");
      }
    } finally {
      clearTimeout(timeoutId);
      setIsGenerating(false);
    }
  };

  const handleSelectSample = (sample: DemoSample) => {
    setError(null);
    setSourceType(sample.sourceType);
    setSourceText(sample.sourceText);
    setCategory(sample.category);
    setPersona(sample.persona);
    setContent(sample.output);

    const newItem: ContentItem = {
      id: crypto.randomUUID(),
      createdAt: new Date().toISOString(),
      sourceType: sample.sourceType,
      sourceText: sample.sourceText,
      category: sample.category,
      persona: sample.persona,
      output: sample.output,
      status: "검수",
    };
    setItems(addItem(newItem));
  };

  const handleStatusChange = (id: string, status: ContentStatus) => {
    setItems(updateItemStatus(id, status));
  };

  return (
    <div className="flex min-h-screen flex-col">
      <Header samples={samples} onSelectSample={handleSelectSample} />

      <main className="mx-auto flex w-full max-w-7xl flex-1 flex-col gap-6 p-6">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-[380px_1fr]">
          <InputPanel
            sourceType={sourceType}
            onSourceTypeChange={setSourceType}
            sourceText={sourceText}
            onSourceTextChange={setSourceText}
            category={category}
            onCategoryChange={setCategory}
            persona={persona}
            onPersonaChange={setPersona}
            onGenerate={handleGenerate}
            isGenerating={isGenerating}
          />

          <div className="flex flex-col gap-6">
            {error && <ErrorBanner message={error} onRetry={handleGenerate} />}
            {isGenerating && (
              <div className="rounded-lg border border-sky-200 bg-sky-50 p-5 text-center text-sm text-sky-700">
                AI가 6종 콘텐츠를 생성하고 있습니다... (최대 20초 소요)
              </div>
            )}
            <ResultTabs content={content} />
            <SafetyPanel flags={content?.safetyFlags ?? []} />
            {content && <CtaPanel ctaText={content.ctaText} />}
          </div>
        </div>

        <ContentBoard items={items} onStatusChange={handleStatusChange} />
      </main>
    </div>
  );
}
