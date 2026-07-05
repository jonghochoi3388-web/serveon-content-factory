"use client";

import { CATEGORY_LABELS, CONTENT_STATUS_OPTIONS, ContentItem, ContentStatus, PERSONA_LABELS } from "@/lib/types";

interface ContentBoardProps {
  items: ContentItem[];
  onStatusChange: (id: string, status: ContentStatus) => void;
}

export default function ContentBoard({ items, onStatusChange }: ContentBoardProps) {
  return (
    <section className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm">
      <h2 className="mb-3 text-sm font-bold text-slate-700">콘텐츠 운영판 (최근 생성 이력)</h2>

      {items.length === 0 ? (
        <p className="text-sm text-slate-400">아직 생성된 콘텐츠가 없습니다.</p>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b border-slate-200 text-slate-500">
                <th className="py-2 pr-3">생성 시각</th>
                <th className="py-2 pr-3">카테고리</th>
                <th className="py-2 pr-3">타깃</th>
                <th className="py-2 pr-3">원본 요약</th>
                <th className="py-2 pr-3">상태</th>
              </tr>
            </thead>
            <tbody>
              {items.map((item) => (
                <tr key={item.id} className="border-b border-slate-100">
                  <td className="py-2 pr-3 whitespace-nowrap text-slate-500">
                    {new Date(item.createdAt).toLocaleString("ko-KR")}
                  </td>
                  <td className="py-2 pr-3 whitespace-nowrap">{CATEGORY_LABELS[item.category]}</td>
                  <td className="py-2 pr-3 whitespace-nowrap">{PERSONA_LABELS[item.persona]}</td>
                  <td className="max-w-xs truncate py-2 pr-3 text-slate-600">{item.sourceText}</td>
                  <td className="py-2 pr-3">
                    <select
                      value={item.status}
                      onChange={(e) => onStatusChange(item.id, e.target.value as ContentStatus)}
                      className="rounded-md border border-slate-300 px-2 py-1 text-sm"
                    >
                      {CONTENT_STATUS_OPTIONS.map((status) => (
                        <option key={status} value={status}>
                          {status}
                        </option>
                      ))}
                    </select>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}
