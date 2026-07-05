"use client";

import { useState } from "react";
import { GeneratedContent } from "@/lib/types";
import CopyButton from "./CopyButton";

const TABS = [
  "블로그 제목",
  "인스타 카드뉴스",
  "페이스북",
  "카카오 FAQ",
  "유튜브 쇼츠",
  "지식iN",
] as const;

type Tab = (typeof TABS)[number];

export default function ResultTabs({ content }: { content: GeneratedContent | null }) {
  const [activeTab, setActiveTab] = useState<Tab>("블로그 제목");

  return (
    <div className="rounded-lg border border-slate-200 bg-white shadow-sm">
      <div className="flex flex-wrap gap-1 border-b border-slate-200 px-3 pt-3">
        {TABS.map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`rounded-t-md px-3 py-2 text-sm font-medium transition-colors ${
              activeTab === tab
                ? "border-b-2 border-sky-700 text-sky-800"
                : "text-slate-500 hover:text-slate-700"
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      <div className="min-h-[280px] p-5">
        {!content ? (
          <p className="flex h-full min-h-[240px] items-center justify-center text-center text-sm text-slate-400">
            왼쪽에서 원본을 입력하고 &quot;콘텐츠 생성&quot; 버튼을 누르거나, 헤더의 &quot;샘플 불러오기&quot;로 예시를 확인해 보세요.
          </p>
        ) : (
          <>
            {activeTab === "블로그 제목" && (
              <ul className="flex flex-col gap-2">
                {content.blogTitles.map((title, i) => (
                  <li
                    key={i}
                    className="flex items-center justify-between gap-3 rounded-md border border-slate-100 bg-slate-50 p-3 text-sm"
                  >
                    <span>{title}</span>
                    <CopyButton text={title} />
                  </li>
                ))}
              </ul>
            )}

            {activeTab === "인스타 카드뉴스" && (
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                {content.instagramCards.map((card, i) => (
                  <div
                    key={i}
                    className="flex flex-col justify-between gap-2 rounded-md border border-slate-200 bg-gradient-to-br from-sky-50 to-teal-50 p-3"
                  >
                    <div>
                      <p className="text-xs font-semibold text-slate-400">카드 {i + 1}</p>
                      <p className="mt-1 text-sm font-bold text-slate-800">{card.title}</p>
                      <p className="mt-1 text-xs leading-5 text-slate-600">{card.body}</p>
                    </div>
                    <CopyButton text={`${card.title}\n${card.body}`} />
                  </div>
                ))}
              </div>
            )}

            {activeTab === "페이스북" && (
              <div className="flex flex-col gap-3">
                <p className="whitespace-pre-wrap rounded-md border border-slate-100 bg-slate-50 p-4 text-sm leading-6">
                  {content.facebookPost}
                </p>
                <div>
                  <CopyButton text={content.facebookPost} />
                </div>
              </div>
            )}

            {activeTab === "카카오 FAQ" && (
              <div className="flex flex-col gap-3 rounded-md border border-slate-100 bg-slate-50 p-4 text-sm">
                <p className="font-semibold text-slate-800">Q. {content.kakaoFaq.question}</p>
                <p className="whitespace-pre-wrap leading-6 text-slate-700">
                  A. {content.kakaoFaq.answer}
                </p>
                <div>
                  <CopyButton text={`Q. ${content.kakaoFaq.question}\nA. ${content.kakaoFaq.answer}`} />
                </div>
              </div>
            )}

            {activeTab === "유튜브 쇼츠" && (
              <div className="flex flex-col gap-3">
                <p className="whitespace-pre-wrap rounded-md border border-slate-100 bg-slate-50 p-4 text-sm leading-6">
                  {content.youtubeShortsScript}
                </p>
                <div>
                  <CopyButton text={content.youtubeShortsScript} />
                </div>
              </div>
            )}

            {activeTab === "지식iN" && (
              <div className="flex flex-col gap-3">
                <p className="whitespace-pre-wrap rounded-md border border-slate-100 bg-slate-50 p-4 text-sm leading-6">
                  {content.jisikinAnswer}
                </p>
                <div>
                  <CopyButton text={content.jisikinAnswer} />
                </div>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}
