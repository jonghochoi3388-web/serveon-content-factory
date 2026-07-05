"use client";

import { useState } from "react";
import { DemoSample } from "@/lib/types";

interface HeaderProps {
  samples: DemoSample[];
  onSelectSample: (sample: DemoSample) => void;
}

export default function Header({ samples, onSelectSample }: HeaderProps) {
  const [open, setOpen] = useState(false);

  return (
    <header className="relative flex items-center justify-between border-b border-slate-200 bg-white px-6 py-4 shadow-sm">
      <div>
        <h1 className="text-xl font-bold text-sky-900">더서브온 AI 콘텐츠 팩토리</h1>
        <p className="text-sm text-slate-500">MVP · AI 초안 생성 후 담당자 검수·승인</p>
      </div>

      <div>
        <button
          onClick={() => setOpen((prev) => !prev)}
          className="rounded-md border border-sky-200 bg-sky-50 px-4 py-2 text-sm font-semibold text-sky-800 transition-colors hover:bg-sky-100"
        >
          샘플 불러오기
        </button>

        {open && (
          <div className="absolute right-6 top-16 z-10 w-80 rounded-lg border border-slate-200 bg-white p-2 shadow-lg">
            <p className="px-2 py-1 text-xs font-semibold text-slate-400">
              API 호출 없이 예시 결과를 즉시 표시합니다
            </p>
            {samples.length === 0 ? (
              <p className="px-2 py-2 text-sm text-slate-400">샘플을 불러오는 중...</p>
            ) : (
              samples.map((sample) => (
                <button
                  key={sample.id}
                  onClick={() => {
                    onSelectSample(sample);
                    setOpen(false);
                  }}
                  className="block w-full rounded-md px-2 py-2 text-left text-sm text-slate-700 transition-colors hover:bg-sky-50"
                >
                  {sample.label}
                </button>
              ))
            )}
          </div>
        )}
      </div>
    </header>
  );
}
