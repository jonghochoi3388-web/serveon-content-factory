"use client";

import { CATEGORY_LABELS, Category, PERSONA_LABELS, Persona } from "@/lib/types";

const CATEGORIES = Object.keys(CATEGORY_LABELS) as Category[];
const PERSONAS = Object.keys(PERSONA_LABELS) as Persona[];

interface InputPanelProps {
  sourceType: "blog" | "topic";
  onSourceTypeChange: (value: "blog" | "topic") => void;
  sourceText: string;
  onSourceTextChange: (value: string) => void;
  category: Category;
  onCategoryChange: (value: Category) => void;
  persona: Persona;
  onPersonaChange: (value: Persona) => void;
  onGenerate: () => void;
  isGenerating: boolean;
}

export default function InputPanel({
  sourceType,
  onSourceTypeChange,
  sourceText,
  onSourceTextChange,
  category,
  onCategoryChange,
  persona,
  onPersonaChange,
  onGenerate,
  isGenerating,
}: InputPanelProps) {
  return (
    <div className="flex flex-col gap-5 rounded-lg border border-slate-200 bg-white p-5 shadow-sm">
      <div>
        <span className="mb-2 block text-sm font-semibold text-slate-700">원본 입력 방식</span>
        <div className="flex gap-4 text-sm">
          <label className="flex items-center gap-2">
            <input
              type="radio"
              name="sourceType"
              checked={sourceType === "blog"}
              onChange={() => onSourceTypeChange("blog")}
            />
            블로그 원본 붙여넣기
          </label>
          <label className="flex items-center gap-2">
            <input
              type="radio"
              name="sourceType"
              checked={sourceType === "topic"}
              onChange={() => onSourceTypeChange("topic")}
            />
            주제만 입력
          </label>
        </div>
      </div>

      <div>
        <label htmlFor="sourceText" className="mb-2 block text-sm font-semibold text-slate-700">
          {sourceType === "blog" ? "블로그 원본 텍스트" : "주제 한 줄"}
        </label>
        <textarea
          id="sourceText"
          value={sourceText}
          onChange={(e) => onSourceTextChange(e.target.value)}
          rows={sourceType === "blog" ? 10 : 3}
          placeholder={
            sourceType === "blog"
              ? "블로그에 게시했던(또는 게시할) 원본 글을 붙여넣어 주세요."
              : "예: 치매검사 병원동행, 직장인 자녀를 위한 안내"
          }
          className="w-full resize-none rounded-md border border-slate-300 p-3 text-sm focus:border-sky-500 focus:outline-none"
        />
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <label htmlFor="category" className="mb-2 block text-sm font-semibold text-slate-700">
            카테고리
          </label>
          <select
            id="category"
            value={category}
            onChange={(e) => onCategoryChange(e.target.value as Category)}
            className="w-full rounded-md border border-slate-300 p-2 text-sm focus:border-sky-500 focus:outline-none"
          >
            {CATEGORIES.map((c) => (
              <option key={c} value={c}>
                {CATEGORY_LABELS[c]}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor="persona" className="mb-2 block text-sm font-semibold text-slate-700">
            타깃 페르소나
          </label>
          <select
            id="persona"
            value={persona}
            onChange={(e) => onPersonaChange(e.target.value as Persona)}
            className="w-full rounded-md border border-slate-300 p-2 text-sm focus:border-sky-500 focus:outline-none"
          >
            {PERSONAS.map((p) => (
              <option key={p} value={p}>
                {PERSONA_LABELS[p]}
              </option>
            ))}
          </select>
        </div>
      </div>

      <button
        onClick={onGenerate}
        disabled={isGenerating || sourceText.trim().length === 0}
        className="rounded-md bg-sky-700 px-4 py-3 text-sm font-semibold text-white transition-colors hover:bg-sky-800 disabled:cursor-not-allowed disabled:bg-slate-300"
      >
        {isGenerating ? "생성 중..." : "콘텐츠 생성"}
      </button>
    </div>
  );
}
